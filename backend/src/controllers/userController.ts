import { Response } from 'express';
import { AuthRequest } from '../middleware/authRequired';
import prisma from '../config/db';

export async function getMe(req: AuthRequest, res: Response) {
  const user = req.user;
  const settings = await prisma.userSettings.findMany({ where: { userId: user.id } });
  return res.json({ user, plan: user.plan, settings });
}
