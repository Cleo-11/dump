FROM node:18-alpine AS build
WORKDIR /app

# enable corepack for pnpm if used
RUN corepack enable && corepack prepare pnpm@latest --activate || true

COPY package.json pnpm-lock.yaml* ./
RUN if [ -f pnpm-lock.yaml ]; then pnpm install --frozen-lockfile; else npm ci; fi

COPY . .

RUN pnpm run prisma:generate || npx prisma generate
RUN pnpm run build || npm run build

FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json ./package.json
COPY --from=build /app/dist ./dist

RUN corepack enable && corepack prepare pnpm@latest --activate || true
RUN if [ -f pnpm-lock.yaml ]; then pnpm install --prod --frozen-lockfile; else npm ci --production; fi

EXPOSE 8000
CMD ["node", "dist/index.js"]
