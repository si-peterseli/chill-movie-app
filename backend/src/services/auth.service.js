import 'dotenv/config';
import bcrypt from 'bcrypt';
import { UniqueConstraintError } from 'sequelize';
import { sequelize, User, RefreshToken } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { signAccessToken } from '../utils/jwt.js';

const DUMMY_HASH = await User.hashPassword('dummy-password-for-timing');

const INVALID_CREDENTIALS = 'Email atau password salah';
const INVALID_SESSION = 'Sesi tidak valid, silakan login kembali';

const normalizeEmail = (email) => String(email).trim().toLowerCase();

const createRefreshToken = async (userId, { familyId, meta = {}, transaction } = {}) => {
  const token = RefreshToken.generateToken();

  const record = await RefreshToken.create(
    {
      userId,
      tokenHash: RefreshToken.hashToken(token),
      ...(familyId && { familyId }),
      expiresAt: new Date(Date.now() + process.env.JWT_ACCESS_EXPIRES_MIN * 60 * 1000),
      userAgent: meta.userAgent ? meta.userAgent.slice(0, 255) : null,
      ipAddress: meta.ipAddress ? meta.ipAddress.slice(0, 45) : null,
    },
    { transaction }
  );

  return { token, record };
};

export const register = async ({ username, email, password }) => {
  try {
    const passwordHash = await User.hashPassword(password);
    return await User.create({ username, email, passwordHash });
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      throw new ApiError(409, 'Email sudah terdaftar');
    }
    throw error;
  }
};

/**
 * @param {{ email: string, password: string }} credentials
 * @param {{ userAgent?: string, ipAddress?: string }} meta
 */
export const login = async ({ email, password }, meta = {}) => {
  const user = await User.findOne({ where: { email: normalizeEmail(email) } });

  const isValid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !isValid) {
    throw new ApiError(401, INVALID_CREDENTIALS);
  }

  const { token: refreshToken } = await createRefreshToken(user.id, { meta });

  return { user, accessToken: signAccessToken(user), refreshToken };
};

export const refresh = async (rawToken, meta = {}) => {
  if (!rawToken) throw new ApiError(401, INVALID_SESSION);

  const result = await sequelize.transaction(async (transaction) => {
    const current = await RefreshToken.findOne({
      where: { tokenHash: RefreshToken.hashToken(rawToken) },
      lock: transaction.LOCK.UPDATE, // cegah dua request refresh bersamaan
      transaction,
    });

    if (!current) return { failed: true };

    if (current.isRevoked) {
      await RefreshToken.revokeFamily(current.familyId, { transaction });
      return { failed: true };
    }

    if (current.isExpired) return { failed: true };

    const user = await User.findByPk(current.userId, { transaction });
    if (!user) return { failed: true };

    const next = await createRefreshToken(user.id, {
      familyId: current.familyId,
      meta,
      transaction,
    });

    await current.update(
      { revokedAt: new Date(), replacedByTokenId: next.record.id },
      { transaction }
    );

    return { user, refreshToken: next.token };
  });

  if (result.failed) throw new ApiError(401, INVALID_SESSION);

  return {
    user: result.user,
    accessToken: signAccessToken(result.user),
    refreshToken: result.refreshToken,
  };
};

export const logout = async (rawToken) => {
  if (!rawToken) return;

  const current = await RefreshToken.findOne({
    where: { tokenHash: RefreshToken.hashToken(rawToken) },
  });

  if (current) {
    await RefreshToken.revokeFamily(current.familyId);
  }
};

export const logoutAll = async (userId) => {
  await RefreshToken.revokeAllByUser(userId);
};