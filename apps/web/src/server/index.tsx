import { Hono } from "hono"
import type { Context } from "hono"
import { readFile } from "node:fs/promises"
import path from "node:path"

import { proxyPosthogRequest } from "./posthog-proxy"
import { getWebEnv } from "./env"
import { routeCategory } from "./routing"
import { renderAppShell } from "./views/app"
import { renderDocsPage } from "./views/docs"
import { renderUnavailableRoute } from "./views/base"
import { renderLandingPage } from "./views/landing"
import { renderSignInLandingPage } from "./views/signin"
import { renderPricingPage } from "./views/pricing"
import { renderPrivacyPage } from "./views/privacy"
import { renderTermsPage } from "./views/terms"

const env = getWebEnv()
const app = new Hono()

const publicAssetBase = "dist/public"

function html(text: string) {
  return new Response(text, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  })
}

function buildApiProxyUrl(pathname: string, search: string) {
  return `${env.API_ORIGIN}${pathname}${search}`
}

async function proxyApiRequest(context: Context) {
  const source = new URL(context.req.url)
  const targetUrl = buildApiProxyUrl(source.pathname, source.search)
  const method = context.req.method
  const requestHeaders = new Headers(context.req.header())
  const forwardedProto = source.protocol.replace(":", "")

  requestHeaders.delete("Host")
  requestHeaders.set("X-Forwarded-Host", source.host)
  requestHeaders.set("X-Forwarded-Proto", forwardedProto)

  const body = ["GET", "HEAD"].includes(method) ? undefined : context.req.raw.body

  const response = await fetch(targetUrl, {
    method,
    headers: requestHeaders,
    body,
    redirect: "manual",
  })

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

function getContentType(pathname: string) {
  if (pathname.endsWith(".css")) return "text/css"
  if (pathname.endsWith(".js")) return "text/javascript"
  if (pathname.endsWith(".png")) return "image/png"
  if (pathname.endsWith(".svg")) return "image/svg+xml"
  if (pathname.endsWith(".ico")) return "image/x-icon"

  return "text/plain"
}

app.get("/assets/*", async (context) => {
  const pathname = new URL(context.req.url).pathname.replace("/assets/", "")
  const normalized = path.normalize(`./${pathname}`)

  if (normalized.startsWith("..")) {
    return new Response("Bad request", { status: 400 })
  }

  const candidates = normalized === "index.css" ? ["index.css", "main.css"] : [normalized]
  let file: Uint8Array | null = null
  let filePath: string | null = null

  for (const candidate of candidates) {
    const currentPath = `${publicAssetBase}/assets/${candidate}`
    try {
      file = await readFile(currentPath)
      file = new Uint8Array(file)
      filePath = currentPath
      break
    } catch {
      filePath = null
    }
  }

  if (!filePath || !file) {
    return new Response("Not found", { status: 404 })
  }

  return new Response(file as unknown as BodyInit, {
    headers: {
      "Content-Type":
        getContentType(filePath) || "application/octet-stream",
    },
  })
})

app.all("/v1/*", async (context) => {
  return proxyApiRequest(context)
})

app.all("/api/auth/*", async (context) => {
  return proxyApiRequest(context)
})

app.get("/healthz", (context) => {
  return context.json({ ok: true, service: "web" })
})

app.get("/ingest/*", async (context) => {
  const pathname = new URL(context.req.url).pathname
  const response = await proxyPosthogRequest(
    context.req.raw,
    env.POSTHOG_PROXY_TARGET,
    pathname,
  )

  return response
})

app.get("/static/*", async (context) => {
  const pathname = new URL(context.req.url).pathname
  const response = await proxyPosthogRequest(
    context.req.raw,
    env.POSTHOG_ASSET_PROXY_TARGET,
    pathname,
  )

  return response
})

app.get("*", (context) => {
  const { pathname } = new URL(context.req.url)
  const category = routeCategory(pathname)
  const apiBase = env.API_ORIGIN

  if (category === "landing") {
    return html(renderLandingPage(pathname, apiBase))
  }

  if (category === "docs") {
    return html(renderDocsPage(pathname, apiBase))
  }

  if (category === "sign-in") {
    return html(renderSignInLandingPage(pathname, apiBase))
  }

  if (category === "pricing") {
    return html(renderPricingPage(pathname, apiBase))
  }

  if (category === "privacy") {
    return html(renderPrivacyPage(pathname, apiBase))
  }

  if (category === "terms") {
    return html(renderTermsPage(pathname, apiBase))
  }

  if (category === "app") {
    return html(renderAppShell(pathname))
  }

  return html(renderUnavailableRoute(pathname))
})

const port = env.FRONTEND_PORT

export default {
  port,
  fetch: app.fetch,
}
