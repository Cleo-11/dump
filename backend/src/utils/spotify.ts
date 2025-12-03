import axios from 'axios';
import env from '../config/env';

type TokenResponse = {
  access_token: string;
  token_type: string;
  scope?: string;
  expires_in?: number;
  refresh_token?: string;
};

type SpotifyUser = {
  id: string;
  display_name?: string;
  images?: Array<{ url: string }>;
  [k: string]: any;
};

const AUTH_BASE = 'https://accounts.spotify.com/api';
const API_BASE = 'https://api.spotify.com/v1';

function getAuthHeader() {
  const cred = `${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`;
  return `Basic ${Buffer.from(cred).toString('base64')}`;
}

export async function exchangeCodeForToken(code: string): Promise<TokenResponse> {
  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'authorization_code');
    params.append('code', code);
    params.append('redirect_uri', env.SPOTIFY_REDIRECT_URI);

    const resp = await axios.post(`${AUTH_BASE}/token`, params.toString(), {
      headers: {
        Authorization: getAuthHeader(),
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return resp.data as TokenResponse;
  } catch (err: any) {
    throw new Error(err?.response?.data?.error || err.message);
  }
}

export async function refreshAccessToken(refreshToken: string): Promise<TokenResponse> {
  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'refresh_token');
    params.append('refresh_token', refreshToken);

    const resp = await axios.post(`${AUTH_BASE}/token`, params.toString(), {
      headers: {
        Authorization: getAuthHeader(),
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return resp.data as TokenResponse;
  } catch (err: any) {
    throw new Error(err?.response?.data?.error || err.message);
  }
}

export async function getUserProfile(accessToken: string): Promise<SpotifyUser> {
  try {
    const resp = await axios.get(`${API_BASE}/me`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return resp.data as SpotifyUser;
  } catch (err: any) {
    throw new Error(err?.response?.data?.error?.message || err.message);
  }
}

export async function getUserPlaylists(accessToken: string) {
  try {
    const resp = await axios.get(`${API_BASE}/me/playlists`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return resp.data;
  } catch (err: any) {
    throw new Error(err?.response?.data?.error?.message || err.message);
  }
}

export async function addTrackToPlaylist(accessToken: string, playlistId: string, trackUri: string) {
  try {
    const resp = await axios.post(`${API_BASE}/playlists/${playlistId}/tracks`, { uris: [trackUri] }, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return resp.data;
  } catch (err: any) {
    throw new Error(err?.response?.data?.error?.message || err.message);
  }
}

export async function getCurrentlyPlaying(accessToken: string) {
  try {
    const resp = await axios.get(`${API_BASE}/me/player/currently-playing`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return resp.data;
  } catch (err: any) {
    if (err?.response?.status === 204) return null;
    throw new Error(err?.response?.data?.error?.message || err.message);
  }
}
