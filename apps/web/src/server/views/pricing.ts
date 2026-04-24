import { renderBasePage } from "./base"

export function renderPricingPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Pricing",
    description: "Starter pricing template.",
    heading: "Pricing",
    currentPath,
    apiBase,
    body: `
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 class="text-2xl font-semibold">Starter Plans</h2>
        <p class="mt-3 text-slate-700">Prototype with this repo for free and decide your first paid plan later.</p>
        <ul class="mt-4 list-disc pl-6 text-slate-700">
          <li>Landing and docs are server-rendered.</li>
          <li>Routes outside reserved space resolve to the authenticated shell.</li>
          <li>PostgreSQL is ready in local docker-compose.</li>
        </ul>
      </div>
    `,
  })
}
