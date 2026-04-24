import { renderBasePage } from "./base"

export function renderLandingPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Vertical Website Starter",
    description: "A compact starting point for landing pages and product apps.",
    heading: "Build, iterate, and ship faster.",
    currentPath,
    apiBase,
    body: `
      <div class="grid gap-4">
        <p class="text-lg text-slate-700">
          This starter gives you server-rendered pages for marketing and docs, plus a signed-in SPA for product routes.
        </p>
      </div>
      <div class="mt-8 grid gap-3 sm:grid-cols-3">
        <a class="rounded-xl border border-slate-200 bg-slate-50 p-4 hover:bg-white" href="/docs">Read docs</a>
        <a class="rounded-xl border border-slate-200 bg-slate-50 p-4 hover:bg-white" href="/app">Open app entry</a>
        <a class="rounded-xl border border-slate-200 bg-slate-50 p-4 hover:bg-white" href="/about">Visit reserved route</a>
      </div>
    `,
  })
}
