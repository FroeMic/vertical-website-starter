export async function proxyPosthogRequest(
  request: Request,
  target: string,
  pathname: string,
) {
  const upstream = new URL(pathname, target)
  const headers = new Headers(request.headers)
  headers.delete("host")
  headers.set("X-Forwarded-For", "web-proxy")

  const response = await fetch(upstream, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? null : request.body,
    redirect: "manual",
  })

  return new Response(response.body, {
    status: response.status,
    headers: {
      "Content-Type":
        response.headers.get("content-type") ??
        "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  })
}
