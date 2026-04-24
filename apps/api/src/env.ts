import { z } from "zod"

const rawApiEnvSchema = z.object({
  API_PORT: z.coerce.number().int().positive().default(3002),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  CORS_ORIGINS: z.string().default("http://localhost:3000"),
  AUTH_SECRET: z.string().min(16),
  AUTH_URL: z.string().optional(),
  SESSION_TTL_SECONDS: z.coerce.number().int().positive().default(7_200),
  DEMO_USER_EMAIL: z.email().default("founder@starter.local"),
  DEMO_USER_PASSWORD: z.string().default("password"),
  DEMO_USER_NAME: z.string().default("Starter Demo User"),
  DATABASE_URL: z.string().default("postgres://postgres:postgres@postgres:5432/starter"),
})

export type ApiEnv = {
  API_PORT: number
  NODE_ENV: "development" | "test" | "production"
  CORS_ORIGINS: string[]
  AUTH_SECRET: string
  AUTH_URL?: string
  SESSION_TTL_SECONDS: number
  DEMO_USER_EMAIL: string
  DEMO_USER_PASSWORD: string
  DEMO_USER_NAME: string
  DATABASE_URL: string
}

export function getApiEnv() {
  const parsed = rawApiEnvSchema.parse(process.env)

  const corsOrigins = parsed.CORS_ORIGINS.split(",")
    .map((value) => value.trim())
    .filter(Boolean)

  return {
    ...parsed,
    CORS_ORIGINS: corsOrigins.length ? corsOrigins : ["http://localhost:3000"],
  } satisfies ApiEnv
}
