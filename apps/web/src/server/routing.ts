import {
  isReservedWorkspaceSlug,
  PUBLIC_RESERVED_WORKSPACE_SLUGS,
} from "@starter/workspace-slugs"

const APP_RESERVED_PREFIXES = ["/api", "/assets", "/ingest", "/static", "/healthz"]
const PUBLIC_RESERVED_PATH_SET = new Set<string>(
  PUBLIC_RESERVED_WORKSPACE_SLUGS as readonly string[],
)

function firstSegment(pathname: string) {
  const trimmed = pathname.replace(/^\/+/, "")
  return trimmed.length ? trimmed.split("/")[0]!.toLowerCase() : ""
}

function isReservedLandingSlug(segment: string) {
  return (
    segment.length === 0 ||
    PUBLIC_RESERVED_PATH_SET.has(segment) ||
    segment === "pricing" ||
    segment === "privacy" ||
    segment === "terms" ||
    segment === "sign-in" ||
    segment === "docs"
  )
}

export function isReservedPath(pathname: string) {
  if (pathname === "/") {
    return true
  }

  if (APP_RESERVED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return true
  }

  const segment = firstSegment(pathname)

  if (isReservedLandingSlug(segment)) {
    return true
  }

  return isReservedWorkspaceSlug(segment)
}

export function routeCategory(pathname: string) {
  if (!isReservedPath(pathname)) {
    return "app"
  }

  if (pathname === "/" || pathname.startsWith("/landing")) {
    return "landing"
  }

  if (pathname === "/docs" || pathname.startsWith("/docs/")) {
    return "docs"
  }

  if (pathname === "/pricing") {
    return "pricing"
  }

  if (pathname === "/privacy") {
    return "privacy"
  }

  if (pathname === "/terms") {
    return "terms"
  }

  if (pathname.startsWith("/sign-in")) {
    return "sign-in"
  }

  return "reserved"
}
