-- Initial migration SQL for Prisma schema
-- Run: psql < this file OR use prisma migrate

CREATE TABLE IF NOT EXISTS "User" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "spotifyId" TEXT UNIQUE NOT NULL,
  "displayName" TEXT NOT NULL,
  "avatarUrl" TEXT,
  "encryptedRefreshToken" TEXT,
  plan TEXT NOT NULL DEFAULT 'free',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "UserSettings" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
  "playlistId" TEXT NOT NULL,
  "autoDumpEnabled" BOOLEAN NOT NULL DEFAULT false,
  "pollIntervalSeconds" INTEGER NOT NULL DEFAULT 300,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT now()
);
