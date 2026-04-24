import { signOut } from "@hono/auth-js/react"
import { Link } from "@tanstack/react-router"
import {
  Bot,
  CalendarClock,
  ChevronsUpDown,
  CircleUserRound,
  LogOut,
  Plus,
  Settings,
  Sparkles,
  TerminalSquare,
} from "lucide-react"
import type { ComponentType, ReactNode } from "react"

import { Button } from "@/client/components/ui/button"
import type { User } from "@/shared/types"

import {
  WORKSPACE_NAV_ITEMS,
  type WorkspaceNavKey,
} from "../route-tree"

const workspaceIcons: Record<WorkspaceNavKey, ComponentType<{ className?: string }>> = {
  agent: Bot,
  sessions: TerminalSquare,
  "scheduled-tasks": CalendarClock,
  skills: Sparkles,
  custom: TerminalSquare,
}

function workspaceRouteTarget(path: string) {
  const [workspaceSlug = "app", ...segments] = path
    .replace(/^\/+/u, "")
    .split("/")
    .filter(Boolean)

  return {
    params: { workspaceSlug },
    to: (segments.length ? `/$workspaceSlug/${segments.join("/")}` : "/$workspaceSlug") as
      | "/$workspaceSlug"
      | "/$workspaceSlug/sessions"
      | "/$workspaceSlug/scheduled-tasks/tasks"
      | "/$workspaceSlug/skills"
      | "/$workspaceSlug/settings/workspace",
  }
}

function getInitials(name: string) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((segment) => segment[0])
    .join("")
    .toUpperCase()

  return initials || "ST"
}

function Breadcrumbs({
  pageTitle,
  workspaceSlug,
}: {
  pageTitle: string
  workspaceSlug: string
}) {
  return (
    <div className="min-w-0 truncate text-sm">
      <Link
        className="font-medium text-zinc-950 hover:underline"
        params={{ workspaceSlug }}
        to="/$workspaceSlug"
      >
        {workspaceSlug}
      </Link>
      <span className="mx-2 text-zinc-400">/</span>
      <span className="truncate text-zinc-500">{pageTitle}</span>
    </div>
  )
}

function WorkspaceSwitcher({ workspaceSlug }: { workspaceSlug: string }) {
  return (
    <button
      className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-zinc-100"
      type="button"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-zinc-950 text-xs font-semibold text-white">
        {workspaceSlug.slice(0, 2).toUpperCase()}
      </span>
      <span className="min-w-0 flex-1 truncate font-medium text-zinc-950">
        {workspaceSlug}
      </span>
      <ChevronsUpDown className="size-4 shrink-0 text-zinc-500" />
    </button>
  )
}

function WorkspacePrimaryNav({
  activeWorkspaceNavKey,
  workspaceSlug,
}: {
  activeWorkspaceNavKey: WorkspaceNavKey
  workspaceSlug: string
}) {
  return (
    <nav className="space-y-1">
      {WORKSPACE_NAV_ITEMS.map((item) => {
        const Icon = workspaceIcons[item.key]
        const active = item.key === activeWorkspaceNavKey

        return (
          <Link
            className={`flex h-9 items-center gap-2 rounded-md px-2.5 text-sm ${
              active
                ? "bg-zinc-950 text-white"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
            }`}
            key={item.key}
            params={workspaceRouteTarget(item.to(workspaceSlug)).params}
            to={workspaceRouteTarget(item.to(workspaceSlug)).to}
          >
            <Icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

function WorkspaceSidebar({
  activeWorkspaceNavKey,
  user,
  workspaceSlug,
}: {
  activeWorkspaceNavKey: WorkspaceNavKey
  user: User
  workspaceSlug: string
}) {
  return (
    <aside className="flex min-h-0 flex-col border-r border-zinc-200 bg-zinc-50">
      <div className="shrink-0 space-y-3 border-b border-zinc-200 p-3">
        <div className="flex items-center gap-2">
          <WorkspaceSwitcher workspaceSlug={workspaceSlug} />
          <Link
            aria-label="New workspace item"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm hover:bg-zinc-100"
            params={{ workspaceSlug }}
            title="New workspace item"
            to="/$workspaceSlug"
          >
            <Plus className="size-4" />
          </Link>
        </div>
        <WorkspacePrimaryNav
          activeWorkspaceNavKey={activeWorkspaceNavKey}
          workspaceSlug={workspaceSlug}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-auto px-3 py-4">
        <p className="px-2 text-xs font-medium uppercase text-zinc-400">
          Recent work
        </p>
        <div className="mt-2 space-y-1">
          {["Launch checklist", "Homepage polish", "Pricing copy"].map((item) => (
            <Link
              className="block truncate rounded-md px-2 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              params={{ workspaceSlug }}
              to="/$workspaceSlug/sessions"
              key={item}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

      <div className="shrink-0 border-t border-zinc-200 p-3">
        <Link
          className="mb-2 flex h-9 items-center gap-2 rounded-md px-2.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          params={{ workspaceSlug }}
          to="/$workspaceSlug/settings/workspace"
        >
          <Settings className="size-4" />
          <span className="truncate">Workspace settings</span>
        </Link>
        <div className="flex items-center gap-2 rounded-md px-2 py-1.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-zinc-200 text-xs font-medium text-zinc-700">
            {getInitials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-zinc-950">
              {user.name}
            </p>
            <p className="truncate text-xs text-zinc-500">{user.email}</p>
          </div>
          <button
            aria-label="Sign out"
            className="grid size-8 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
            onClick={() => {
              void signOut({ callbackUrl: `/${workspaceSlug}` })
            }}
            title="Sign out"
            type="button"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}

export function WorkspaceShell({
  activeWorkspaceNavKey,
  children,
  pageTitle,
  user,
  workspaceSlug,
}: {
  activeWorkspaceNavKey: WorkspaceNavKey
  children: ReactNode
  pageTitle: string
  user: User
  workspaceSlug: string
}) {
  return (
    <div className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-zinc-50 text-zinc-950">
      <div className="grid min-h-0 flex-1 overflow-hidden md:grid-cols-[16rem_minmax(0,1fr)]">
        <WorkspaceSidebar
          activeWorkspaceNavKey={activeWorkspaceNavKey}
          user={user}
          workspaceSlug={workspaceSlug}
        />
        <main className="flex min-h-0 flex-col overflow-hidden bg-white">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-zinc-200 px-4 md:px-6">
            <Breadcrumbs pageTitle={pageTitle} workspaceSlug={workspaceSlug} />
            <Button size="sm" variant="outline">
              <CircleUserRound className="mr-2 size-4" />
              {user.name}
            </Button>
          </header>
          <div className="min-h-0 flex-1 overflow-auto px-4 py-6 md:px-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
