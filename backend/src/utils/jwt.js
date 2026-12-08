import 'dotenv/config';
import jwt from 'jsonwebtoken';

export const signAccessToken = (user) =>
  jwt.sign({ role: user.role }, process.env.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    subject: String(user.id),
    expiresIn: Math.floor(process.env.JWT_ACCESS_EXPIRES_MIN * 60 * 1000 / 1000),
    issuer: process.env.JWT_ISSUER,
    ...(process.env.JWT_AUDIENCE && { audience: process.env.JWT_AUDIENCE }),
  });


export const verifyAccessToken = (token) =>
  jwt.verify(token, process.env.JWT_ACCESS_SECRET, {
    algorithms: ['HS256'],
    issuer: process.env.JWT_ISSUER,
    ...(process.env.JWT_AUDIENCE && { audience: process.env.JWT_AUDIENCE }),
  });