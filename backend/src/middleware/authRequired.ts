import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from '../config/jwt';
import prisma from '../config/db';

export interface AuthRequest extends Request {
  user?: any;
}

export default async function authRequired(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
    const token = auth.split(' ')[1];
    const payload = verifyJWT<{ userId: string }>(token);
    if (!payload || !payload.userId) return res.status(401).json({ error: 'Invalid token' });
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return res.status(401).json({ error: 'User not found' });
    req.user = user;
    return next();
  } catch (err: any) {
    return res.status(401).json({ error: err.message || 'Unauthorized' });
  }
}
