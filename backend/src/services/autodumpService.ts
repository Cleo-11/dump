import prisma from '../config/db';

export async function startAutoDump(userId: string, playlistId: string, pollIntervalSeconds = 300) {
  const settings = await prisma.userSettings.create({
    data: {
      userId,
      playlistId,
      pollIntervalSeconds,
      autoDumpEnabled: true
    }
  });
  return settings;
}

export async function stopAutoDump(userId: string) {
  const settings = await prisma.userSettings.updateMany({
    where: { userId },
    data: { autoDumpEnabled: false }
  });
  return settings;
}

export async function getAutoDumpStatus(userId: string) {
  const settings = await prisma.userSettings.findFirst({ where: { userId } });
  return settings;
}

export default { startAutoDump, stopAutoDump, getAutoDumpStatus };
