import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/import")({
  ssr: false,
  head: () => ({ meta: [{ title: "Import | Rewound" }] }),
  pendingComponent: () => <p>Loading…</p>,
  component: ImportPage,
})

function ImportPage() {
  return (
    <>
      <h1>Import</h1>
      <p>The import tool isn't ready yet.</p>
    </>
  )
}
