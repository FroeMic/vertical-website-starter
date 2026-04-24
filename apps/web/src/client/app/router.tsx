import { SessionProvider } from "@hono/auth-js/react"
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  useLocation,
  useParams,
} from "@tanstack/react-router"

import { SettingsShell } from "@/client/app/app-shell/SettingsShell"
import { WorkspaceShell } from "@/client/app/app-shell/WorkspaceShell"
import { Authenticated } from "@/client/app/auth"
import { parseAppRoute } from "@/client/app/route-tree"
import { SettingsPage } from "@/client/app/pages/settings"
import { WorkspacePage } from "@/client/app/pages/workspace"

const rootRoute = createRootRoute({
  component: () => (
    <SessionProvider>
      <Outlet />
    </SessionProvider>
  ),
})

const workspaceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "$workspaceSlug",
  component: () => <Outlet />,
})

function WorkspaceShellRoute() {
  const { workspaceSlug } = useParams({ from: workspaceRoute.id })
  const location = useLocation()
  const route = parseAppRoute(location.pathname)

  return (
    <Authenticated>
      {(user) => (
        <WorkspaceShell
          activeWorkspaceNavKey={route.mode === "workspace" ? route.workspaceNavKey : "agent"}
          pageTitle={route.pageTitle}
          user={user}
          workspaceSlug={workspaceSlug}
        >
          <Outlet />
        </WorkspaceShell>
      )}
    </Authenticated>
  )
}

function SettingsShellRoute() {
  const { workspaceSlug } = useParams({ from: workspaceRoute.id })
  const location = useLocation()
  const route = parseAppRoute(location.pathname)

  return (
    <Authenticated>
      {(user) => (
        <SettingsShell
          activeSettingsNavKey={route.mode === "settings" ? route.settingsNavKey : "settings-workspace"}
          pageTitle={route.pageTitle}
          user={user}
          workspaceSlug={workspaceSlug}
        >
          <Outlet />
        </SettingsShell>
      )}
    </Authenticated>
  )
}

function WorkspaceRoutePage() {
  const { workspaceSlug } = useParams({ from: workspaceRoute.id })
  const location = useLocation()
  const route = parseAppRoute(location.pathname)

  return (
    <Authenticated>
      {(user) => (
        <WorkspacePage
          route={route}
          userEmail={user.email}
          workspaceSlug={workspaceSlug}
        />
      )}
    </Authenticated>
  )
}

function SettingsRoutePage() {
  const { workspaceSlug } = useParams({ from: workspaceRoute.id })
  const location = useLocation()
  const route = parseAppRoute(location.pathname)

  return <SettingsPage route={route} workspaceSlug={workspaceSlug} />
}

const workspaceShellRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  id: "workspace-shell",
  component: WorkspaceShellRoute,
})

const workspaceIndexRoute = createRoute({
  getParentRoute: () => workspaceShellRoute,
  path: "/",
  component: WorkspaceRoutePage,
})

const workspaceSessionsRoute = createRoute({
  getParentRoute: () => workspaceShellRoute,
  path: "sessions",
  component: WorkspaceRoutePage,
})

const workspaceScheduledTasksRoute = createRoute({
  getParentRoute: () => workspaceShellRoute,
  path: "scheduled-tasks/tasks",
  component: WorkspaceRoutePage,
})

const workspaceSkillsRoute = createRoute({
  getParentRoute: () => workspaceShellRoute,
  path: "skills",
  component: WorkspaceRoutePage,
})

const settingsShellRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: "settings",
  component: SettingsShellRoute,
})

const settingsIndexRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "/",
  component: SettingsRoutePage,
})

const settingsUserRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "user",
  component: SettingsRoutePage,
})

const settingsAgentRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "agent",
  component: SettingsRoutePage,
})

const settingsWorkspaceRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "workspace",
  component: SettingsRoutePage,
})

const settingsMembersRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "workspace/members",
  component: SettingsRoutePage,
})

const settingsUsageRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "workspace/usage",
  component: SettingsRoutePage,
})

const settingsBillingRoute = createRoute({
  getParentRoute: () => settingsShellRoute,
  path: "workspace/billing",
  component: SettingsRoutePage,
})

const routeTree = rootRoute.addChildren([
  workspaceRoute.addChildren([
    workspaceShellRoute.addChildren([
      workspaceIndexRoute,
      workspaceSessionsRoute,
      workspaceScheduledTasksRoute,
      workspaceSkillsRoute,
    ]),
    settingsShellRoute.addChildren([
      settingsIndexRoute,
      settingsUserRoute,
      settingsAgentRoute,
      settingsWorkspaceRoute,
      settingsMembersRoute,
      settingsUsageRoute,
      settingsBillingRoute,
    ]),
  ]),
])

export const router = createRouter({
  defaultPreload: "intent",
  routeTree,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
