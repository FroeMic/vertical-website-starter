import { POSTHOG_ENABLED, POSTHOG_HOST, POSTHOG_TOKEN } from "@/shared/env"

if (POSTHOG_ENABLED) {
  import("posthog-js")
    .then((module) => {
      const posthog = module.default

      if (typeof posthog?.init === "function") {
        posthog.init(POSTHOG_TOKEN, {
          api_host: POSTHOG_HOST,
          capture_pageview: true,
        })
      }
    })
    .catch((error) => {
      console.warn("PostHog init failed", error)
    })
}
