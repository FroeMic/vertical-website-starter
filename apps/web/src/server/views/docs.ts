import { renderBasePage } from "./base"

export function renderDocsPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Docs",
    description: "Starter app docs and architecture notes.",
    heading: "Docs",
    currentPath,
    apiBase,
    body: `
      <p class="text-slate-700">
        Use this starter as a baseline for product pages and internal apps.
      </p>
      <ol class="mt-4 list-decimal space-y-2 pl-6 text-slate-700">
        <li>Landing and docs pages are rendered by <code>apps/web/src/server</code>.</li>
        <li>API endpoints live in <code>apps/api/src/features</code>.</li>
        <li>Signed-in shell and route-aware SPA parsing are in <code>apps/web/src/client/app</code>.</li>
        <li>PostHog integration is optional and controlled via <code>.env</code>.</li>
      </ol>
      <p class="mt-6">
        Feature path examples: <code>apps/web/src/client/app</code>,
        <code>apps/web/src/client/features</code>,
        <code>apps/api/src/features/auth</code>.
      </p>
      <a class="mt-6 inline-block rounded-md border border-slate-300 px-4 py-2 hover:bg-slate-50" href="/">
        Back to landing
      </a>
    `,
  })
}
