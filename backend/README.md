# Dump Backend

Node.js + Express + TypeScript + Prisma backend scaffold for the Dump project. Built for AWS (ECS/Fargate) with Spotify OAuth.

## Features

- **Spotify OAuth** (Authorization Code Flow) with JWT authentication
- **AES-256-GCM encryption** for Spotify refresh tokens
- **PostgreSQL** database via Prisma ORM
- **AWS-ready** architecture (ECS, Fargate, RDS)
- **TypeScript** strongly typed codebase
- **Multi-stage Docker build** for production deployments

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pnpm install
# or npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `SPOTIFY_CLIENT_ID` - From Spotify Developer Dashboard
- `SPOTIFY_CLIENT_SECRET` - From Spotify Developer Dashboard
- `SPOTIFY_REDIRECT_URI` - e.g., `http://localhost:8000/auth/callback`
- `JWT_SECRET` - Random secret for signing JWTs (e.g., 32+ char string)
- `TOKEN_ENCRYPTION_KEY` - Random secret for AES encryption (e.g., 32+ char string)
- `AWS_REGION` - AWS region (e.g., `ap-south-1`)

### 3. Database Setup

#### Option A: Local PostgreSQL with Docker Compose

```bash
docker-compose up -d db
```

#### Option B: Use Your Own PostgreSQL

Update `DATABASE_URL` in `.env` to point to your database.

### 4. Run Prisma Migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Start Development Server

```bash
pnpm run dev
```

Server will start on `http://localhost:8000`.

## API Endpoints

### Auth

- `GET /auth/login` - Returns Spotify OAuth URL
- `GET /auth/callback?code=...` - Handles OAuth callback, returns JWT

### User

- `GET /me` - Returns authenticated user + settings (requires JWT)

### Playlists

- `GET /playlists` - Fetch user's Spotify playlists (requires JWT)
- `POST /playlists/:playlistId/add` - Add track to playlist (requires JWT)
  - Body: `{ "trackUri": "spotify:track:..." }`

### Auto-Dump

- `POST /auto-dump/start` - Start auto-dump for playlist (requires JWT)
  - Body: `{ "playlistId": "...", "pollIntervalSeconds": 300 }`
- `POST /auto-dump/stop` - Stop auto-dump (requires JWT)
- `GET /auto-dump/status` - Get auto-dump settings (requires JWT)

## Project Structure

```
backend/
  src/
    index.ts               # Entry point
    app.ts                 # Express app setup
    config/
      env.ts               # Environment variables
      db.ts                # Prisma client
      crypto.ts            # AES-256-GCM encryption
      jwt.ts               # JWT signing/verification
      aws.ts               # AWS SDK v3 clients
    routes/
      auth.ts              # Auth routes
      users.ts             # User routes
      playlists.ts         # Playlist routes
      autodump.ts          # Auto-dump routes
    controllers/
      authController.ts
      userController.ts
      playlistController.ts
      autodumpController.ts
    services/
      authService.ts       # OAuth flow logic
      playlistService.ts   # Spotify API calls
      autodumpService.ts   # Settings persistence
      spotifyService.ts    # Token management
    middleware/
      authRequired.ts      # JWT verification middleware
    utils/
      spotify.ts           # Spotify API helpers
  prisma/
    schema.prisma          # Database schema
    migration.sql          # SQL migration
  Dockerfile               # Multi-stage production build
  docker-compose.yml       # Local dev with Postgres
  package.json
  tsconfig.json
  .env.example
  README.md
  docs/
    aws-ecs.md             # AWS deployment guide
```

## Docker / AWS Deployment

### Local Docker Build

```bash
docker build -t dump-backend .
docker run -p 8000:8000 --env-file .env dump-backend
```

### AWS ECS Deployment

See **[docs/aws-ecs.md](docs/aws-ecs.md)** for a complete step-by-step guide to deploy on AWS ECS Fargate with RDS PostgreSQL.

## Scripts

- `pnpm run dev` - Start development server with hot reload
- `pnpm run build` - Compile TypeScript to `dist/`
- `pnpm run start` - Run production build
- `pnpm run prisma:generate` - Generate Prisma client
- `pnpm run prisma:migrate` - Run migrations (production)

## Security Notes

- Refresh tokens are encrypted with **AES-256-GCM** before storage
- JWTs are signed with **HS256** algorithm
- Use strong random secrets for `JWT_SECRET` and `TOKEN_ENCRYPTION_KEY`
- In production, store secrets in AWS Secrets Manager or SSM Parameter Store

## License

Private project - all rights reserved.
