import { Save } from "lucide-react"

import { Button } from "@/client/components/ui/button"

import type { AppRouteContext } from "../route-tree"

function Field({
  defaultValue,
  label,
  type = "text",
}: {
  defaultValue: string
  label: string
  type?: string
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium text-zinc-800">{label}</span>
      <input
        className="h-10 rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none focus:border-zinc-400"
        defaultValue={defaultValue}
        type={type}
      />
    </label>
  )
}

function SwitchRow({
  checked = false,
  label,
}: {
  checked?: boolean
  label: string
}) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm">
      <span className="font-medium text-zinc-800">{label}</span>
      <input className="size-4 accent-zinc-950" defaultChecked={checked} type="checkbox" />
    </label>
  )
}

export function SettingsPage({
  route,
  workspaceSlug,
}: {
  route: AppRouteContext
  workspaceSlug: string
}) {
  if (route.mode !== "settings") {
    return null
  }

  const isUser = route.settingsNavKey === "settings-user"
  const isBilling = route.settingsNavKey === "settings-billing"
  const title = route.pageTitle

  return (
    <section className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-zinc-950">
            {title}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">{workspaceSlug}</p>
        </div>
        <Button size="sm">
          <Save className="mr-2 size-4" />
          Save
        </Button>
      </div>

      {isBilling ? (
        <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
          {["Starter", "Growth", "Enterprise"].map((plan, index) => (
            <div className="flex items-center justify-between gap-4 p-4" key={plan}>
              <div>
                <p className="font-medium text-zinc-950">{plan}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {index === 0 ? "Current plan" : "Available plan"}
                </p>
              </div>
              <Button size="sm" variant={index === 0 ? "outline" : "default"}>
                {index === 0 ? "Current" : "Select"}
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <form className="space-y-6">
          <div className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 md:grid-cols-2">
            <Field
              defaultValue={isUser ? "Starter Demo User" : "Starter Workspace"}
              label={isUser ? "Name" : "Display name"}
            />
            <Field
              defaultValue={isUser ? "founder@starter.local" : workspaceSlug}
              label={isUser ? "Email" : "Slug"}
              type={isUser ? "email" : "text"}
            />
          </div>

          <div className="grid gap-2">
            <SwitchRow checked label="Email updates" />
            <SwitchRow checked={!isUser} label="Usage summaries" />
            <SwitchRow label="Beta features" />
          </div>
        </form>
      )}
    </section>
  )
}
