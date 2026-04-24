import { Hono } from "hono"
import { cors } from "hono/cors"
import { logger } from "hono/logger"

import { getApiEnv } from "@/env"
import { createAuthRouter } from "@/features/auth/routes"
import { createHealthRouter } from "@/features/health/routes"

export function createApiApp() {
  const env = getApiEnv()
  const app = new Hono()
    .use("*", logger())
    .use(
      "*",
      cors({
        origin: env.CORS_ORIGINS,
        allowMethods: ["GET", "POST", "OPTIONS"],
        allowHeaders: ["Content-Type", "Accept"],
        credentials: true,
        exposeHeaders: ["Set-Cookie"],
      }),
    )
    .route("/", createHealthRouter())
    .route("/", createAuthRouter())
    .notFound((context) => {
      return context.json({ error: "Not found" }, 404)
    })

  return app
}

export type ApiApp = ReturnType<typeof createApiApp>
