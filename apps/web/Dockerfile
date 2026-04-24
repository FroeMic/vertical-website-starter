FROM oven/bun:1.3

WORKDIR /app

COPY package.json ./
COPY bun.lock ./
COPY apps/web ./apps/web
COPY packages ./packages

RUN bun install
RUN bun run build:web

ENV NODE_ENV=production
EXPOSE 3000
CMD ["bun", "run", "--cwd", "apps/web", "start"]
