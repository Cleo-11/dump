import express from 'express';
import authRequired, { AuthRequest } from '../middleware/authRequired';
import prisma from '../config/db';

const router = express.Router();

router.get('/me', authRequired, async (req: AuthRequest, res) => {
  const user = req.user;
  const settings = await prisma.userSettings.findMany({ where: { userId: user.id } });
  return res.json({ user, plan: user.plan, settings });
});

export default router;
