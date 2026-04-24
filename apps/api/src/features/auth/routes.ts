import { authHandler, getAuthUser, initAuthConfig } from "@hono/auth-js"
import Credentials from "@auth/core/providers/credentials"
import { Hono } from "hono"

import { getApiEnv } from "@/env"
import { normalizeWorkspaceSlug } from "@starter/workspace-slugs"

function toErrorResponse(message: string, status = 400) {
  return Response.json({ error: message }, { status })
}

function getDemoUser() {
  const env = getApiEnv()

  return {
    id: "user_demo",
    email: env.DEMO_USER_EMAIL,
    password: env.DEMO_USER_PASSWORD,
    name: env.DEMO_USER_NAME,
  }
}

export function createAuthRouter() {
  const router = new Hono()

  router.use(
    "*",
    initAuthConfig(() => {
      const env = getApiEnv()

      return {
        basePath: "/api/auth",
        secret: env.AUTH_SECRET,
        trustHost: true,
        session: {
          maxAge: env.SESSION_TTL_SECONDS,
          strategy: "jwt",
        },
        providers: [
          Credentials({
            credentials: {
              email: { label: "Email", type: "email" },
              password: { label: "Password", type: "password" },
            },
            authorize(credentials) {
              const email =
                typeof credentials.email === "string"
                  ? credentials.email.trim()
                  : ""
              const password =
                typeof credentials.password === "string"
                  ? credentials.password
                  : ""
              const demo = getDemoUser()

              if (
                email.toLowerCase() !== demo.email.toLowerCase() ||
                password !== demo.password
              ) {
                return null
              }

              return {
                id: demo.id,
                email: demo.email,
                name: demo.name,
              }
            },
          }),
        ],
        callbacks: {
          jwt({ token, user }) {
            if (user) {
              token.id = user.id
              token.name = user.name
              token.email = user.email
            }

            return token
          },
          session({ session, token }) {
            return {
              ...session,
              user: {
                id: String(token.id ?? "user_demo"),
                email: String(token.email ?? ""),
                name: String(token.name ?? ""),
              },
            }
          },
        },
      }
    }),
  )

  router.use("/api/auth/*", authHandler())

  router.get("/v1/auth/config", (context) => {
    const env = getApiEnv()
    const slug = normalizeWorkspaceSlug(env.DEMO_USER_NAME)

    return context.json({
      demoWorkspaceSlug: slug,
      demoEmail: env.DEMO_USER_EMAIL,
      sessionTtlSeconds: env.SESSION_TTL_SECONDS,
      reservedWorkspaceSlugs: [
        "api",
        "docs",
        "pricing",
        "signin",
        "signout",
      ],
    })
  })

  router.get("/v1/auth/me", async (context) => {
    const auth = await getAuthUser(context)
    const user = auth?.session?.user

    if (!user?.email) {
      return toErrorResponse("Missing authentication", 401)
    }

    return context.json({
      user: {
        id: String(user.id ?? "user_demo"),
        email: user.email,
        name: user.name ?? user.email,
      },
    })
  })

  return router
}
