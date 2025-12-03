# Quick Install & Run Commands

## Local Development Setup

### 1. Install Dependencies
```bash
cd backend
pnpm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Start PostgreSQL (Docker)
```bash
docker-compose up -d db
```

### 4. Initialize Database
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Run Development Server
```bash
pnpm run dev
```

Server runs at: http://localhost:8000

---

## Production Build

### Build TypeScript
```bash
pnpm run build
```

### Run Production
```bash
NODE_ENV=production pnpm start
```

---

## Docker

### Build Image
```bash
docker build -t dump-backend .
```

### Run Container
```bash
docker run -p 8000:8000 --env-file .env dump-backend
```

### Full Stack (App + DB)
```bash
docker-compose up
```

---

## AWS Deployment

See **[docs/aws-ecs.md](docs/aws-ecs.md)** for complete guide.

### Quick ECR Push
```bash
# Login to ECR
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com

# Build & tag
docker build -t dump-backend .
docker tag dump-backend:latest <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/dump-backend:latest

# Push
docker push <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/dump-backend:latest
```

---

## Testing Endpoints

### Get Spotify Login URL
```bash
curl http://localhost:8000/auth/login
```

### Test Authenticated Route
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" http://localhost:8000/me
```

---

## Prisma Commands

### Generate Client
```bash
npx prisma generate
```

### Create Migration
```bash
npx prisma migrate dev --name migration_name
```

### Deploy Migrations (Production)
```bash
npx prisma migrate deploy
```

### Open Prisma Studio
```bash
npx prisma studio
```

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :8000   # Windows
```

### Prisma Client Not Found
```bash
npx prisma generate
```

### Database Connection Failed
- Check DATABASE_URL in .env
- Ensure PostgreSQL is running
- Verify credentials and host

### Docker Build Fails
```bash
# Clear Docker cache
docker builder prune -a
```
