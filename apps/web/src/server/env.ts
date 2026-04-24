import { z } from "zod"

const schema = z.object({
  API_ORIGIN: z.url().default("http://127.0.0.1:3002"),
  VITE_API_BASE_URL: z.string().default("/"),
  FRONTEND_PORT: z.coerce.number().int().positive().default(3000),
  LANDING_PAGE_DOMAIN: z.url().default("http://localhost:3000"),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  VITE_POSTHOG_ENABLED: z
    .preprocess(
      (value) => (value === undefined ? undefined : String(value).toLowerCase()),
      z
        .string()
        .transform((value) => value === "true")
        .default(false),
    )
    .default(false),
  VITE_POSTHOG_HOST: z.string().default("/ingest"),
  VITE_POSTHOG_TOKEN: z.string().default(""),
  POSTHOG_PROXY_TARGET: z.url().default("https://eu.i.posthog.com"),
  POSTHOG_ASSET_PROXY_TARGET: z.url().default("https://eu-assets.i.posthog.com"),
})

export type WebEnv = {
  API_ORIGIN: string
  VITE_API_BASE_URL: string
  FRONTEND_PORT: number
  LANDING_PAGE_DOMAIN: string
  NODE_ENV: "development" | "test" | "production"
  VITE_POSTHOG_ENABLED: boolean
  VITE_POSTHOG_HOST: string
  VITE_POSTHOG_TOKEN: string
  POSTHOG_PROXY_TARGET: string
  POSTHOG_ASSET_PROXY_TARGET: string
}

export function getWebEnv(): WebEnv {
  return schema.parse(process.env)
}
