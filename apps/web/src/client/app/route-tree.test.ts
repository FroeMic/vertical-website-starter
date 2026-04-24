import { describe, expect, test } from "bun:test"

import { parseAppRoute } from "./route-tree"

describe("workspace route tree", () => {
  test("parses workspace navigation routes", () => {
    expect(parseAppRoute("/app/sessions")).toMatchObject({
      mode: "workspace",
      workspaceSlug: "app",
      workspaceNavKey: "sessions",
      pageTitle: "Sessions",
    })
  })

  test("parses settings routes as a separate shell surface", () => {
    expect(parseAppRoute("/acme/settings/workspace/billing")).toMatchObject({
      mode: "settings",
      workspaceSlug: "acme",
      settingsNavKey: "settings-billing",
      pageTitle: "Billing",
    })
  })
})
