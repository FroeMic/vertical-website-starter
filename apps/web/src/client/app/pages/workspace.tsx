import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  MessageSquareText,
  Paperclip,
  Send,
  Sparkles,
} from "lucide-react"

import { Button } from "@/client/components/ui/button"

import type { AppRouteContext } from "../route-tree"

const activity = [
  "Landing page copy updated",
  "Pricing section reviewed",
  "Workspace invite accepted",
]

function AgentComposer() {
  return (
    <section className="max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-zinc-950 text-white">
          <Sparkles className="size-5" />
        </span>
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-zinc-950">
            Agent
          </h1>
          <p className="text-sm text-zinc-500">Ready for a new product task.</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
        <textarea
          className="min-h-36 w-full resize-none border-0 bg-white p-4 text-sm outline-none placeholder:text-zinc-400"
          placeholder="Ask the workspace agent to draft, build, or inspect something..."
        />
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-3 py-2">
          <Button size="sm" variant="ghost">
            <Paperclip className="mr-2 size-4" />
            Attach
          </Button>
          <Button size="sm">
            <Send className="mr-2 size-4" />
            Send
          </Button>
        </div>
      </div>
    </section>
  )
}

function WorkspaceOverview({
  route,
  userEmail,
}: {
  route: AppRouteContext
  userEmail: string
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <AgentComposer />

      <aside className="space-y-6">
        <section>
          <h2 className="text-sm font-medium text-zinc-950">Status</h2>
          <div className="mt-3 space-y-2">
            {[
              ["User", userEmail],
              ["Route", route.normalizedPath],
              ["Mode", route.mode],
            ].map(([label, value]) => (
              <div
                className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                key={label}
              >
                <span className="text-zinc-500">{label}</span>
                <span className="truncate font-medium text-zinc-950">{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-medium text-zinc-950">Recent activity</h2>
          <div className="mt-3 space-y-2">
            {activity.map((item) => (
              <div
                className="flex items-start gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                key={item}
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <span className="text-zinc-700">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  )
}

function ListPage({
  icon: Icon,
  items,
  title,
}: {
  icon: typeof MessageSquareText
  items: string[]
  title: string
}) {
  return (
    <section className="max-w-4xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-zinc-200 bg-zinc-50">
            <Icon className="size-4 text-zinc-700" />
          </span>
          <h1 className="text-2xl font-semibold tracking-normal text-zinc-950">
            {title}
          </h1>
        </div>
        <Button size="sm" variant="outline">
          <ArrowUpRight className="mr-2 size-4" />
          Open
        </Button>
      </div>

      <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
        {items.map((item) => (
          <a
            className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-zinc-50"
            href="#"
            key={item}
          >
            <span className="font-medium text-zinc-950">{item}</span>
            <span className="text-zinc-400">Updated today</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function WorkspacePage({
  route,
  userEmail,
}: {
  route: AppRouteContext
  workspaceSlug: string
  userEmail: string
}) {
  if (route.mode !== "workspace") {
    return null
  }

  if (route.workspaceNavKey === "sessions") {
    return (
      <ListPage
        icon={MessageSquareText}
        items={["Homepage audit", "Billing plan review", "Release notes draft"]}
        title="Sessions"
      />
    )
  }

  if (route.workspaceNavKey === "scheduled-tasks") {
    return (
      <ListPage
        icon={CalendarClock}
        items={["Weekly content refresh", "Usage report", "Churn-risk scan"]}
        title="Scheduled Tasks"
      />
    )
  }

  if (route.workspaceNavKey === "skills") {
    return (
      <ListPage
        icon={Sparkles}
        items={["Landing page builder", "Docs reviewer", "Support triage"]}
        title="Skills"
      />
    )
  }

  return <WorkspaceOverview route={route} userEmail={userEmail} />
}
