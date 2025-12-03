import prisma from '../config/db';
import { decryptText } from '../config/crypto';
import * as spotify from '../utils/spotify';

export async function getAccessTokenForUser(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('User not found');
  if (!user.encryptedRefreshToken) throw new Error('No refresh token stored');
  const refreshToken = decryptText(user.encryptedRefreshToken);
  const tokens = await spotify.refreshAccessToken(refreshToken);
  return tokens.access_token;
}

export default {
  getAccessTokenForUser
};
