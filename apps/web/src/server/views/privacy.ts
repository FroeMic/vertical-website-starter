import { renderBasePage } from "./base"

export function renderPrivacyPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Privacy",
    description: "Privacy notice and cookie guidance.",
    heading: "Privacy",
    currentPath,
    apiBase,
    body: `
      <p class="text-slate-700">
        This starter does not include tracking by default. PostHog is optional and can
        be enabled per environment.
      </p>
      <ul class="mt-4 list-disc pl-6 text-slate-700">
        <li>Session cookie is HttpOnly and signed.</li>
        <li>Only essential metadata from authenticated sessions is kept.</li>
      </ul>
    `,
  })
}
