import { renderBasePage } from "./base"

export function renderTermsPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Terms",
    description: "Starter terms template.",
    heading: "Terms",
    currentPath,
    apiBase,
    body: `
      <div class="space-y-3 text-slate-700">
        <p>These are illustrative terms used by this starter project.</p>
        <p>Use this section for your own legal terms before release.</p>
      </div>
    `,
  })
}
