import { signOut } from "@hono/auth-js/react"
import { Link } from "@tanstack/react-router"
import {
  Bot,
  ChartNoAxesColumn,
  ChevronLeft,
  CreditCard,
  LogOut,
  Settings,
  UserRound,
  UsersRound,
} from "lucide-react"
import type { ComponentType, ReactNode } from "react"

import type { User } from "@/shared/types"

import {
  SETTINGS_NAV_ITEMS,
  type SettingsNavKey,
} from "../route-tree"

const settingsIcons: Record<SettingsNavKey, ComponentType<{ className?: string }>> = {
  "settings-user": UserRound,
  "settings-agent": Bot,
  "settings-workspace": Settings,
  "settings-members": UsersRound,
  "settings-usage": ChartNoAxesColumn,
  "settings-billing": CreditCard,
  "settings-custom": Settings,
}

function settingsRouteTarget(path: string) {
  const [workspaceSlug = "app", ...segments] = path
    .replace(/^\/+/u, "")
    .split("/")
    .filter(Boolean)

  return {
    params: { workspaceSlug },
    to: `/$workspaceSlug/${segments.join("/")}` as
      | "/$workspaceSlug/settings/user"
      | "/$workspaceSlug/settings/agent"
      | "/$workspaceSlug/settings/workspace"
      | "/$workspaceSlug/settings/workspace/members"
      | "/$workspaceSlug/settings/workspace/usage"
      | "/$workspaceSlug/settings/workspace/billing",
  }
}

export function SettingsShell({
  activeSettingsNavKey,
  children,
  pageTitle,
  user,
  workspaceSlug,
}: {
  activeSettingsNavKey: SettingsNavKey
  children: ReactNode
  pageTitle: string
  user: User
  workspaceSlug: string
}) {
  return (
    <div className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-zinc-50 text-zinc-950">
      <div className="grid min-h-0 flex-1 overflow-hidden md:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="flex min-h-0 flex-col border-r border-zinc-200 bg-zinc-50">
          <div className="shrink-0 border-b border-zinc-200 p-3">
            <Link
              className="flex h-9 items-center gap-2 rounded-md px-2.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              params={{ workspaceSlug }}
              to="/$workspaceSlug"
            >
              <ChevronLeft className="size-4" />
              <span>Back to workspace</span>
            </Link>
          </div>

          <div className="min-h-0 flex-1 overflow-auto p-3">
            <div className="mb-5 px-2">
              <p className="text-sm font-medium text-zinc-950">Settings</p>
              <p className="mt-1 truncate text-xs text-zinc-500">
                {workspaceSlug}
              </p>
            </div>

            <nav className="space-y-1">
              {SETTINGS_NAV_ITEMS.map((item) => {
                const Icon = settingsIcons[item.key]
                const active = item.key === activeSettingsNavKey

                return (
                  <Link
                    className={`flex h-9 items-center gap-2 rounded-md px-2.5 text-sm ${
                      active
                        ? "bg-zinc-950 text-white"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                    }`}
                    key={item.key}
                    params={settingsRouteTarget(item.to(workspaceSlug)).params}
                    to={settingsRouteTarget(item.to(workspaceSlug)).to}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="shrink-0 border-t border-zinc-200 p-3">
            <button
              className="flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-left text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              onClick={() => {
                void signOut({ callbackUrl: `/${workspaceSlug}` })
              }}
              type="button"
            >
              <LogOut className="size-4" />
              <span>Sign out</span>
            </button>
          </div>
        </aside>

        <main className="flex min-h-0 flex-col overflow-hidden bg-white">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-zinc-200 px-4 md:px-6">
            <div className="min-w-0 truncate text-sm">
              <Link
                className="font-medium text-zinc-950 hover:underline"
                params={{ workspaceSlug }}
                to="/$workspaceSlug/settings/workspace"
              >
                Settings
              </Link>
              <span className="mx-2 text-zinc-400">/</span>
              <span className="truncate text-zinc-500">{pageTitle}</span>
            </div>
            <div className="truncate text-sm text-zinc-500">{user.email}</div>
          </header>

          <div className="min-h-0 flex-1 overflow-auto px-4 py-6 md:px-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
