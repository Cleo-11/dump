import express from 'express';
import authRequired, { AuthRequest } from '../middleware/authRequired';
import autodumpService from '../services/autodumpService';

const router = express.Router();

router.post('/auto-dump/start', authRequired, async (req: AuthRequest, res) => {
  try {
    const { playlistId, pollIntervalSeconds } = req.body;
    if (!playlistId) return res.status(400).json({ error: 'playlistId required' });
    const settings = await autodumpService.startAutoDump(req.user.id, playlistId, pollIntervalSeconds);
    return res.json(settings);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.post('/auto-dump/stop', authRequired, async (req: AuthRequest, res) => {
  try {
    await autodumpService.stopAutoDump(req.user.id);
    return res.json({ ok: true });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/auto-dump/status', authRequired, async (req: AuthRequest, res) => {
  try {
    const settings = await autodumpService.getAutoDumpStatus(req.user.id);
    return res.json(settings);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
