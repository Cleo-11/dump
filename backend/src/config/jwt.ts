import jwt from 'jsonwebtoken';
import env from './env';

export type JwtPayload = {
  userId: string;
  iat?: number;
  exp?: number;
};

export function signJWT(payload: JwtPayload, expiresIn = '7d') {
  if (!env.JWT_SECRET) throw new Error('JWT_SECRET not configured');
  return jwt.sign(payload, env.JWT_SECRET, { algorithm: 'HS256', expiresIn });
}

export function verifyJWT<T extends object = any>(token: string): T {
  if (!env.JWT_SECRET) throw new Error('JWT_SECRET not configured');
  return jwt.verify(token, env.JWT_SECRET) as T;
}
