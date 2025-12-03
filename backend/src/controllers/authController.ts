import { Request, Response } from 'express';
import { buildSpotifyLoginUrl, handleSpotifyCallback } from '../services/authService';

export async function login(_req: Request, res: Response) {
  const url = buildSpotifyLoginUrl();
  return res.json({ url });
}

export async function callback(req: Request, res: Response) {
  const code = req.query.code as string;
  if (!code) return res.status(400).json({ error: 'Missing code' });
  try {
    const result = await handleSpotifyCallback(code);
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
