import { Response } from 'express';
import { AuthRequest } from '../middleware/authRequired';
import autodumpService from '../services/autodumpService';

export async function start(req: AuthRequest, res: Response) {
  try {
    const { playlistId, pollIntervalSeconds } = req.body;
    if (!playlistId) return res.status(400).json({ error: 'playlistId required' });
    const settings = await autodumpService.startAutoDump(req.user.id, playlistId, pollIntervalSeconds);
    return res.json(settings);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}

export async function stop(req: AuthRequest, res: Response) {
  try {
    await autodumpService.stopAutoDump(req.user.id);
    return res.json({ ok: true });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}

export async function status(req: AuthRequest, res: Response) {
  try {
    const settings = await autodumpService.getAutoDumpStatus(req.user.id);
    return res.json(settings);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
