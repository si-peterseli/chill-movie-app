import * as authService from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import { setAuthCookies, clearAuthCookies } from '../utils/cookies.js';

// Metadata perangkat untuk disimpan bersama refresh token.
const getClientMeta = (req) => ({
  userAgent: req.get('user-agent'),
  ipAddress: req.ip,
});

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const user = await authService.register({ username, email, password });

  res.status(201).json({
    success: true,
    message: 'Registrasi berhasil',
    data: { user },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { user, accessToken, refreshToken } = await authService.login(
    { email, password },
    getClientMeta(req)
  );

  setAuthCookies(res, { accessToken, refreshToken });

  res.status(200).json({
    success: true,
    message: 'Login berhasil',
    data: { user },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  try {
    const { user, accessToken, refreshToken } = await authService.refresh(
      req.cookies?.refreshToken,
      getClientMeta(req)
    );

    setAuthCookies(res, { accessToken, refreshToken });

    res.status(200).json({
      success: true,
      message: 'Token berhasil diperbarui',
      data: { user },
    });
  } catch (error) {
    clearAuthCookies(res);
    throw error;
  }
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logout(req.cookies?.refreshToken);
  clearAuthCookies(res);

  res.status(200).json({
    success: true,
    message: 'Logout berhasil',
  });
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAll(req.user.id);
  clearAuthCookies(res);

  res.status(200).json({
    success: true,
    message: 'Berhasil logout dari semua perangkat',
  });
});

export const me = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: { user: req.user },
  });
});