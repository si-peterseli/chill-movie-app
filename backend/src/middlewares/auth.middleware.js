import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { verifyAccessToken } from '../utils/jwt.js';

const extractToken = (req) => {
  if (req.cookies?.accessToken) return req.cookies.accessToken;

  const [scheme, token] = req.get('authorization')?.split(' ') ?? [];
  return scheme === 'Bearer' && token ? token : null;
};

export const authenticate = asyncHandler(async (req, _res, next) => {
  const token = extractToken(req);
  if (!token) throw new ApiError(401, 'Autentikasi diperlukan');

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      // code memudahkan frontend memicu refresh token
      throw new ApiError(401, 'Access token kedaluwarsa', [{ code: 'TOKEN_EXPIRED' }]);
    }
    throw new ApiError(401, 'Access token tidak valid');
  }

  const user = await User.findByPk(payload.sub, {
    attributes: { exclude: ['passwordHash'] },
  });
  if (!user) throw new ApiError(401, 'Akun tidak ditemukan');

  req.user = user;
  next();
});

export const authorize = (...allowedRoles) => (req, _res, next) => {
  if (!req.user) throw new ApiError(401, 'Autentikasi diperlukan');

  if (!allowedRoles.includes(req.user.role)) {
    throw new ApiError(403, 'Anda tidak memiliki akses ke resource ini');
  }
  next();
};