import { PUBLIC_RESERVED_WORKSPACE_SLUGS } from "@starter/workspace-slugs"

export type StaticPageProps = {
  title: string
  description: string
  heading: string
  body: string
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

function renderNav(activePath: string) {
  return `
    <nav class="mt-8 flex flex-wrap gap-6 text-sm">
      ${NAV_LINKS.map(
        ({ href, label }) => `
          <a
            class="text-slate-700 hover:text-slate-900 ${activePath === href ? "font-semibold text-slate-900" : ""}"
            href="${href}"
          >
            ${label}
          </a>
        `,
      ).join("")}
    </nav>
  `
}

function reservedSlugLinks() {
  return PUBLIC_RESERVED_WORKSPACE_SLUGS.map(
    (slug) => `<li>${slug}</li>`,
  ).join("")
}

function renderFooter() {
  return `
    <footer class="mt-16 border-t border-slate-200 pt-6 text-sm text-slate-500">
      <p>Feature folders are reserved by default for landing/docs and future product routes.</p>
      <ul class="mt-2 flex flex-wrap gap-3">${reservedSlugLinks()}</ul>
    </footer>
  `
}

export function renderBasePage(
  props: StaticPageProps & {
    currentPath: string
    includeAppBundle?: boolean
    apiBase: string
  },
) {
  const {
    title,
    description,
    heading,
    body,
    currentPath,
    includeAppBundle,
    apiBase,
  } = props

  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${title}</title>
        <meta name="description" content="${description}" />
        <link rel="stylesheet" href="/assets/main.css" />
      </head>
      <body class="bg-slate-50 text-slate-900 antialiased">
        <main class="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
          <p class="mb-2 text-xs uppercase tracking-[0.3em] text-sky-700">Starter Kit</p>
          <h1 class="text-4xl font-bold">${heading}</h1>
          ${renderNav(currentPath)}
        <section class="mt-10 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            ${body}
          </section>
          ${renderFooter()}
        </main>
        ${includeAppBundle ? `<script src="/assets/index.js" type="module"></script>` : ""}
      </body>
    </html>`
}

export function renderUnavailableRoute(pathname: string) {
  return renderBasePage({
    title: "Page not found",
    description: "This page is unknown.",
    heading: "Not Found",
    body: `<p class="text-slate-700">We could not find <strong>${pathname}</strong>.</p>`,
    currentPath: "/",
    apiBase: "http://localhost:3002",
  })
}
