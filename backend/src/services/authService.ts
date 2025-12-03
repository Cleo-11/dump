import prisma from '../config/db';
import env from '../config/env';
import { exchangeCodeForToken } from '../utils/spotify';
import { encryptText } from '../config/crypto';
import { signJWT } from '../config/jwt';

export function buildSpotifyLoginUrl(state?: string) {
  const scopes = [
    'user-read-private',
    'user-read-email',
    'playlist-modify-public',
    'playlist-modify-private',
    'user-read-playback-state',
    'user-read-currently-playing'
  ];
  const params = new URLSearchParams({
    client_id: env.SPOTIFY_CLIENT_ID,
    response_type: 'code',
    redirect_uri: env.SPOTIFY_REDIRECT_URI,
    scope: scopes.join(' '),
    show_dialog: 'true'
  });
  if (state) params.append('state', state);
  return `https://accounts.spotify.com/authorize?${params.toString()}`;
}

export async function handleSpotifyCallback(code: string) {
  const tokens = await exchangeCodeForToken(code);
  if (!tokens.access_token) throw new Error('Failed to obtain access token');
  const profile = await (await import('../utils/spotify')).getUserProfile(tokens.access_token);

  // Upsert user
  const encrypted = tokens.refresh_token ? encryptText(tokens.refresh_token) : null;

  const user = await prisma.user.upsert({
    where: { spotifyId: profile.id },
    update: {
      displayName: profile.display_name || profile.id,
      avatarUrl: profile.images && profile.images[0] ? profile.images[0].url : null,
      encryptedRefreshToken: encrypted ?? undefined
    },
    create: {
      spotifyId: profile.id,
      displayName: profile.display_name || profile.id,
      avatarUrl: profile.images && profile.images[0] ? profile.images[0].url : null,
      encryptedRefreshToken: encrypted
    }
  });

  const token = signJWT({ userId: user.id });

  return { token, user };
}
