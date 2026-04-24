import { getApiEnv } from "@/env"
import { createApiApp } from "./app"

const env = getApiEnv()
const app = createApiApp()

const port = env.API_PORT

console.info(`[api] starting on http://localhost:${port}`)

export default {
  port,
  fetch: app.fetch,
}
