import { Response } from 'express';
import { AuthRequest } from '../middleware/authRequired';
import playlistService from '../services/playlistService';

export async function getPlaylists(req: AuthRequest, res: Response) {
  try {
    const playlists = await playlistService.getPlaylistsForUser(req.user.id);
    return res.json(playlists);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}

export async function addTrack(req: AuthRequest, res: Response) {
  try {
    const { playlistId } = req.params;
    const { trackUri } = req.body;
    if (!trackUri) return res.status(400).json({ error: 'trackUri required' });
    const result = await playlistService.addTrack(req.user.id, playlistId, trackUri);
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
}
