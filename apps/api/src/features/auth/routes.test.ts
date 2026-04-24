import { describe, expect, test } from "bun:test"

import { createApiApp } from "@/app"

function withAuthEnv() {
  process.env.AUTH_SECRET = "test-auth-secret-that-is-long-enough"
  delete process.env.AUTH_URL
  process.env.DEMO_USER_EMAIL = "founder@starter.local"
  process.env.DEMO_USER_PASSWORD = "password"
  process.env.DEMO_USER_NAME = "Starter Demo User"
}

describe("Auth.js routes", () => {
  test("exposes the Auth.js session endpoint", async () => {
    withAuthEnv()

    const app = createApiApp()
    const response = await app.request("http://localhost/api/auth/session")

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual(null)
  })

  test("keeps the starter /v1/auth/me contract protected by Auth.js", async () => {
    withAuthEnv()

    const app = createApiApp()
    const response = await app.request("http://localhost/v1/auth/me")

    expect(response.status).toBe(401)
    await expect(response.json()).resolves.toEqual({
      error: "Missing authentication",
    })
  })
})
