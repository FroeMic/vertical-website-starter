import { WEB_API_BASE } from "@/shared/env"

export type ApiResult<T> =
  | {
      ok: true
      data: T
    }
  | {
      ok: false
      error: string
      status: number
    }

async function requestJson<T>(input: RequestInfo, init: RequestInit = {}) {
  const response = await fetch(input, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    ...init,
  })
  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json")
  const payload = isJson ? await response.json().catch(() => null) : null
  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: (payload?.error as string) ?? "Request failed",
    }
  }

  return { ok: true, data: payload as T }
}

export function api<T>(path: string, init: RequestInit = {}) {
  const normalisedApiBase = WEB_API_BASE.replace(/\/+$/u, "")
  const hasPath = path.startsWith("/")
  const url = path.startsWith("http")
    ? path
    : `${normalisedApiBase}${hasPath ? path : `/${path}`}`

  return requestJson<T>(url, init)
}
