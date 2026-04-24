import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"

import "@/shared/posthog"
import "@/client/styles.css"
import { router } from "@/client/app/router"

const root = document.getElementById("spa-root")

if (!root) {
  throw new Error("Root container #spa-root was not found.")
}

createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
