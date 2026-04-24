import { Hono } from "hono"

import { pingDatabase } from "@/db"
import { getApiEnv } from "@/env"

export function createHealthRouter() {
  return new Hono()
    .get("/v1/health", (context) => {
      return context.json({
        ok: true,
        service: "api",
      })
    })
    .get("/v1/health/db", async (context) => {
      const env = getApiEnv()

      try {
        const database = await pingDatabase(env)

        return context.json({
          ok: true,
          database,
        })
      } catch (error) {
        console.error(error)

        return context.json(
          {
            ok: false,
            database: null,
            error: "Unable to connect to database",
          },
          503,
        )
      }
    })
}
