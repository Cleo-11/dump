import express from 'express';
import { buildSpotifyLoginUrl, handleSpotifyCallback } from '../services/authService';

const router = express.Router();

router.get('/login', (_req, res) => {
  const url = buildSpotifyLoginUrl();
  return res.json({ url });
});

router.get('/callback', async (req, res) => {
  const code = req.query.code as string;
  if (!code) return res.status(400).json({ error: 'Missing code' });
  try {
    const result = await handleSpotifyCallback(code);
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
