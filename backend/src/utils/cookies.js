import 'dotenv/config';

// Refresh token hanya dikirim browser ke endpoint /auth
const REFRESH_COOKIE_PATH = `/api/v1/auth`;

const baseOptions = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE,
  sameSite: process.env.COOKIE_SAMESITE,
  ...(process.env.COOKIE_DOMAIN && { domain: process.env.COOKIE_DOMAIN }),
};

const setAuthCookies = (res, { accessToken, refreshToken }) => {
  res.cookie('accessToken', accessToken, {
    ...baseOptions,
    path: '/',
    maxAge: process.env.JWT_ACCESS_EXPIRES_MIN * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    ...baseOptions,
    path: REFRESH_COOKIE_PATH,
    maxAge: process.env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60 * 1000,
  });
};

const clearAuthCookies = (res) => {
  res.clearCookie('accessToken', { ...baseOptions, path: '/' });
  res.clearCookie('refreshToken', { ...baseOptions, path: REFRESH_COOKIE_PATH });
};

export { setAuthCookies, clearAuthCookies };
