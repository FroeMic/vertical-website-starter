FROM oven/bun:1.3

WORKDIR /app

COPY package.json ./
COPY bun.lock ./
COPY apps/api ./apps/api
COPY packages ./packages

RUN bun install
RUN bun run build:api

ENV NODE_ENV=production
EXPOSE 3002
CMD ["bun", "run", "--cwd", "apps/api", "start"]
