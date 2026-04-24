export const SYSTEM_RESERVED_WORKSPACE_SLUGS = [
  "api",
  "auth",
  "oauth",
  "docs",
  "ingest",
  "login",
  "logout",
  "platform",
  "pricing",
  "security",
  "status",
  "terms",
  "privacy",
] as const

export const PUBLIC_RESERVED_WORKSPACE_SLUGS = [
  "about",
  "blog",
  "careers",
  "features",
  "help",
  "jobs",
  "release-notes",
] as const

export const RESERVED_WORKSPACE_SLUGS = [
  ...SYSTEM_RESERVED_WORKSPACE_SLUGS,
  ...PUBLIC_RESERVED_WORKSPACE_SLUGS,
] as const

export type ReservedWorkspaceSlug = (typeof RESERVED_WORKSPACE_SLUGS)[number]
const RESERVED_WORKSPACE_SLUG_SET = new Set<string>(RESERVED_WORKSPACE_SLUGS)

export function normalizeWorkspaceSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function isReservedWorkspaceSlug(value: string) {
  const normalized = normalizeWorkspaceSlug(value)

  return normalized.length > 0 && RESERVED_WORKSPACE_SLUG_SET.has(normalized)
}
