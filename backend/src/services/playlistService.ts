import * as spotifyUtils from '../utils/spotify';
import spotifyService from './spotifyService';

export async function getPlaylistsForUser(userId: string) {
  const accessToken = await spotifyService.getAccessTokenForUser(userId);
  return spotifyUtils.getUserPlaylists(accessToken);
}

export async function addTrack(userId: string, playlistId: string, trackUri: string) {
  const accessToken = await spotifyService.getAccessTokenForUser(userId);
  return spotifyUtils.addTrackToPlaylist(accessToken, playlistId, trackUri);
}

export default { getPlaylistsForUser, addTrack };
