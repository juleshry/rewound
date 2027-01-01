import { createRouter } from "@tanstack/react-router"
import { NotFound } from "./features/not-found/not-found.tsx"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    // The not found page brings its own layout, so it must not render inside another one.
    notFoundMode: "root",
    defaultNotFoundComponent: NotFound,
  })
}
