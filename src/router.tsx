import { createRouter } from "@tanstack/react-router"
import { NotFound } from "./features/layout/not-found.tsx"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultNotFoundComponent: NotFound,
  })
}
