import { renderBasePage } from "./base"

export function renderSignInLandingPage(currentPath: string, apiBase: string) {
  return renderBasePage({
    title: "Sign in",
    description: "Sign in to enter the starter SPA.",
    heading: "Sign in",
    currentPath,
    apiBase,
    body: `
      <p class="text-slate-700">
        Use your local demo credentials to sign in from the SPA.
      </p>
      <ul class="mt-4 list-disc pl-6 text-slate-700">
        <li>Email: use the value set in <code>DEMO_USER_EMAIL</code>.</li>
        <li>Password: use <code>DEMO_USER_PASSWORD</code>.</li>
      </ul>
      <p class="mt-6">
        Open any non-reserved route like <a class="text-sky-700 underline" href="/project/dashboard">/project/dashboard</a> to use the app shell.
      </p>
    `,
  })
}
