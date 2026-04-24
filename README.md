# Vertical Website Starter

A compact Bun + Hono + React starter focused on:

- server-rendered landing/docs pages
- an Auth.js authenticated TanStack Router SPA behind non-reserved routes
- Dockerized local stack with Postgres
- clear, feature-folder-oriented source layout

## What’s included

- `apps/web` for pages and the signed-in shell
- `apps/api` for API endpoints
- `apps/web/src/client/app/router.tsx` for the typed SPA route tree
- `packages/workspace-slugs` for workspace slug validation
- `docker-compose.yml` with `web`, `api`, and `postgres`
- Optional PostHog proxying and browser init via env flags

The starter intentionally does **not** include WorkOS/Better Auth and does **not** ship a platform shell.

## Route behavior

- Reserved/static routes are rendered by `apps/web/src/server/*`:
  - `/`, `/pricing`, `/docs`, `/privacy`, `/terms`, `/sign-in`
  - reserved asset/proxy prefixes (`/assets`, `/api`, `/ingest`, `/static`, `/healthz`)
- All other top-level slugs resolve to the signed-in SPA shell.
  - Example workspace routes: `/app`, `/app/sessions`, `/app/scheduled-tasks/tasks`, `/acme/settings/workspace`
- The SPA uses TanStack Router, so sidebar/settings navigation is client-side after the first document load.
- `/api/auth/*` is proxied from `web` to `api` for Auth.js endpoints.
- `/v1/auth/me` remains as a small compatibility endpoint backed by the Auth.js session.

### Auth flow

1. Visit `http://localhost:3000/app`.
2. Sign in using `DEMO_USER_EMAIL` / `DEMO_USER_PASSWORD`.
3. Auth.js issues the `authjs.session-token` cookie.
4. TanStack Router mounts workspace/settings shell routes without full page reloads.

## Optional PostHog

Set the following in `.env`:

- `VITE_POSTHOG_ENABLED=true`
- `VITE_POSTHOG_TOKEN=<token>`
- `VITE_POSTHOG_HOST` (defaults to `/ingest`)

If disabled (default), PostHog init is skipped.

## Runbook

1. Copy env and install dependencies.

```bash
cp .env.example .env
bun install
```

2. Start all services.

```bash
docker compose up --build -d
```

3. Verify services.

```bash
curl -s http://localhost:3000/app | head
curl -si http://localhost:3000/assets/main.css | head -n 1
curl -si http://localhost:3000/assets/index.css | head -n 1
curl -si http://localhost:3000/v1/auth/me
```

4. Test a signed-in flow (same-origin cookie path).

```bash
csrf=$(curl -s -c /tmp/starter.cookies -b /tmp/starter.cookies \
  http://localhost:3000/api/auth/csrf \
  | sed -E 's/.*"csrfToken":"([^"]+)".*/\1/')

curl -s -c /tmp/starter.cookies -b /tmp/starter.cookies \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H 'X-Auth-Return-Redirect: 1' \
  -d "csrfToken=$csrf&email=founder@starter.local&password=password&callbackUrl=http://localhost:3000/app" \
  http://localhost:3000/api/auth/callback/credentials

curl -s -b /tmp/starter.cookies http://localhost:3000/api/auth/session
curl -s -b /tmp/starter.cookies http://localhost:3000/v1/auth/me
```

5. Stop services.

```bash
docker compose down
```

## Script shortcuts

```bash
bun run build:web
bun run build:api
bun run docker:up
bun run docker:down
```

## Notes on DB behavior

- `docker compose down` intentionally stops all containers and Postgres.
- If you only restart one service container, Postgres remains separate with its own lifecycle.
- If a service dies in startup, check container logs first (`docker compose logs web` / `logs api`).
