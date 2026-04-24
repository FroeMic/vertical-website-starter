export type WorkspaceNavKey =
  | "agent"
  | "sessions"
  | "scheduled-tasks"
  | "skills"
  | "custom"

export type SettingsNavKey =
  | "settings-user"
  | "settings-agent"
  | "settings-workspace"
  | "settings-members"
  | "settings-usage"
  | "settings-billing"
  | "settings-custom"

export type AppRouteContext =
  | {
      mode: "workspace"
      workspaceSlug: string
      workspaceNavKey: WorkspaceNavKey
      sections: string[]
      pageTitle: string
      normalizedPath: string
    }
  | {
      mode: "settings"
      workspaceSlug: string
      settingsNavKey: SettingsNavKey
      sections: string[]
      pageTitle: string
      normalizedPath: string
    }

export interface SidebarNavItem<TKey extends string = string> {
  key: TKey
  label: string
  to: (workspaceSlug: string) => string
}

export const WORKSPACE_NAV_ITEMS: SidebarNavItem<WorkspaceNavKey>[] = [
  {
    key: "agent",
    label: "Agent",
    to: (workspaceSlug) => `/${workspaceSlug}`,
  },
  {
    key: "sessions",
    label: "Sessions",
    to: (workspaceSlug) => `/${workspaceSlug}/sessions`,
  },
  {
    key: "scheduled-tasks",
    label: "Scheduled Tasks",
    to: (workspaceSlug) => `/${workspaceSlug}/scheduled-tasks/tasks`,
  },
  {
    key: "skills",
    label: "Skills",
    to: (workspaceSlug) => `/${workspaceSlug}/skills`,
  },
]

export const SETTINGS_NAV_ITEMS: SidebarNavItem<SettingsNavKey>[] = [
  {
    key: "settings-user",
    label: "Account",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/user`,
  },
  {
    key: "settings-agent",
    label: "Agent",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/agent`,
  },
  {
    key: "settings-workspace",
    label: "Workspace",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/workspace`,
  },
  {
    key: "settings-members",
    label: "Members",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/workspace/members`,
  },
  {
    key: "settings-usage",
    label: "Usage",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/workspace/usage`,
  },
  {
    key: "settings-billing",
    label: "Billing",
    to: (workspaceSlug) => `/${workspaceSlug}/settings/workspace/billing`,
  },
]

function normalizePathname(pathname: string) {
  const withoutQuery = pathname.includes("?")
    ? pathname.slice(0, pathname.indexOf("?"))
    : pathname
  const withoutTrailingSlash = withoutQuery.replace(/\/+$/u, "")

  if (!withoutTrailingSlash || withoutTrailingSlash === "/") {
    return "/app"
  }

  return withoutTrailingSlash.startsWith("/")
    ? withoutTrailingSlash
    : `/${withoutTrailingSlash}`
}

function workspaceTitleFor(segments: string[]) {
  if (segments.length === 0) {
    return "Agent"
  }

  if (segments[0] === "sessions") {
    return "Sessions"
  }

  if (segments[0] === "scheduled-tasks") {
    return "Scheduled Tasks"
  }

  if (segments[0] === "skills") {
    return "Skills"
  }

  return segments.map(formatSegment).join(" / ")
}

function settingsNavKeyFor(segments: string[]): SettingsNavKey {
  if (segments.length === 0) {
    return "settings-workspace"
  }

  if (segments[0] === "user") {
    return "settings-user"
  }

  if (segments[0] === "agent") {
    return "settings-agent"
  }

  if (segments[0] === "workspace") {
    if (segments[1] === "members") {
      return "settings-members"
    }

    if (segments[1] === "usage") {
      return "settings-usage"
    }

    if (segments[1] === "billing") {
      return "settings-billing"
    }

    return "settings-workspace"
  }

  return "settings-custom"
}

function workspaceNavKeyFor(segments: string[]): WorkspaceNavKey {
  if (segments.length === 0) {
    return "agent"
  }

  if (segments[0] === "sessions") {
    return "sessions"
  }

  if (segments[0] === "scheduled-tasks") {
    return "scheduled-tasks"
  }

  if (segments[0] === "skills") {
    return "skills"
  }

  return "custom"
}

function formatSegment(segment: string) {
  return decodeURIComponent(segment)
    .replace(/-/gu, " ")
    .replace(/\b\w/gu, (value) => value.toUpperCase())
}

function settingsTitleFor(segments: string[]) {
  if (segments.length === 0) {
    return "Workspace"
  }

  if (segments[0] === "user") {
    return "Account"
  }

  if (segments[0] === "agent") {
    return "Agent"
  }

  if (segments[0] === "workspace") {
    if (segments[1]) {
      return formatSegment(segments[1])
    }

    return "Workspace"
  }

  return segments.map(formatSegment).join(" / ")
}

export function parseAppRoute(pathname: string): AppRouteContext {
  const normalizedPath = normalizePathname(pathname)
  const [workspaceSlug = "app", ...segments] = normalizedPath
    .replace(/^\/+/u, "")
    .split("/")
    .filter(Boolean)

  if (segments[0] === "settings") {
    const settingsSegments = segments.slice(1)

    return {
      mode: "settings",
      workspaceSlug,
      settingsNavKey: settingsNavKeyFor(settingsSegments),
      sections: settingsSegments,
      pageTitle: settingsTitleFor(settingsSegments),
      normalizedPath,
    }
  }

  return {
    mode: "workspace",
    workspaceSlug,
    workspaceNavKey: workspaceNavKeyFor(segments),
    sections: segments,
    pageTitle: workspaceTitleFor(segments),
    normalizedPath,
  }
}
