import { createFileRoute } from "@tanstack/react-router"
import { NotFound } from "../features/not-found/not-found.tsx"

// Prerendered as 404.html, which static hosts serve for unknown addresses.
export const Route = createFileRoute("/404")({
  head: () => ({ meta: [{ title: "Page not found | Rewound" }] }),
  component: NotFound,
})
