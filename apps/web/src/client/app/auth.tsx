import { useSession } from "@hono/auth-js/react"
import { useNavigate, useParams } from "@tanstack/react-router"
import type { ReactNode } from "react"

import { SignInForm } from "@/client/features/auth/sign-in-form"
import type { User } from "@/shared/types"

function sessionUserToStarterUser(sessionUser: {
  email?: string | null
  id?: string | null
  name?: string | null
}): User {
  return {
    id: sessionUser.id ?? "user_demo",
    email: sessionUser.email ?? "",
    name: sessionUser.name ?? sessionUser.email ?? "User",
  }
}

function SignInScreen({ onSignedIn }: { onSignedIn: () => Promise<void> }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-6 py-12">
      <section className="w-full max-w-sm">
        <div className="mb-6">
          <p className="text-sm font-medium text-zinc-500">
            Starter Workspace
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal text-zinc-950">
            Sign in
          </h1>
        </div>
        <SignInForm onSignedIn={onSignedIn} />
      </section>
    </main>
  )
}

export function Authenticated({
  children,
}: {
  children: (user: User) => ReactNode
}) {
  const { data: session, status } = useSession()
  const navigate = useNavigate()
  const { workspaceSlug = "app" } = useParams({ strict: false })

  if (status === "loading") {
    return (
      <main className="grid min-h-dvh place-items-center bg-zinc-50">
        <p className="text-sm text-zinc-500">Loading...</p>
      </main>
    )
  }

  if (!session?.user?.email) {
    return (
      <SignInScreen
        onSignedIn={async () => {
          await navigate({
            params: { workspaceSlug },
            to: "/$workspaceSlug",
          })
        }}
      />
    )
  }

  return children(sessionUserToStarterUser(session.user))
}
