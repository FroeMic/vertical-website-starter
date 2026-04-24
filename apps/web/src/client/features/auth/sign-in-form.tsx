import { signIn } from "@hono/auth-js/react"
import { LogIn } from "lucide-react"
import { useState, type FormEvent } from "react"

import { Button } from "@/client/components/ui/button"

type SignInFormProps = {
  onSignedIn: () => void | Promise<void>
}

export function SignInForm({ onSignedIn }: SignInFormProps) {
  const [email, setEmail] = useState("founder@starter.local")
  const [password, setPassword] = useState("password")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (!response?.ok) {
      setError(response?.error ?? "Invalid credentials")
      return
    }

    await onSignedIn()
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium text-zinc-800">
        Email
        <input
          className="mt-1 h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-zinc-950 outline-none focus:border-zinc-400"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="founder@starter.local"
          required
          type="email"
        />
      </label>
      <label className="block text-sm font-medium text-zinc-800">
        Password
        <input
          className="mt-1 h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-zinc-950 outline-none focus:border-zinc-400"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password"
          required
          type="password"
        />
      </label>
      {error && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
      <Button className="w-full" disabled={loading} type="submit">
        <LogIn className="mr-2 size-4" />
        {loading ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  )
}
