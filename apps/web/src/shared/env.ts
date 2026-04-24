export const WEB_API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? "/"

export const POSTHOG_ENABLED =
  import.meta.env.VITE_POSTHOG_ENABLED === "true" &&
  Boolean(import.meta.env.VITE_POSTHOG_TOKEN)

export const POSTHOG_HOST =
  import.meta.env.VITE_POSTHOG_HOST ?? "/ingest"

export const POSTHOG_TOKEN = import.meta.env.VITE_POSTHOG_TOKEN ?? ""
