import { createFileRoute } from "@tanstack/react-router"
import { ImportPage } from "../features/import-flow/import-page.tsx"
import { type ImportPageId, isImportPageId } from "../features/import-flow/state/import-steps.ts"
import { StepsNav } from "../features/import-flow/steps-nav/steps-nav.tsx"
import { PageHeader } from "../components/layout/page-header/page-header.tsx"
import { PageIntro } from "../components/layout/page-intro/page-intro.tsx"

export const Route = createFileRoute("/import")({
  ssr: false,
  validateSearch: ({ step }: Record<string, unknown>): { step?: ImportPageId } =>
    isImportPageId(step) ? { step } : {},
  head: () => ({ meta: [{ title: "Import | Rewound" }] }),
  pendingComponent: LoadingPage,
  component: ImportRoute,
})

function ImportRoute() {
  const { step = "files" } = Route.useSearch()
  return <ImportPage requested={step} />
}

function LoadingPage() {
  return (
    <>
      <PageHeader>
        <StepsNav page="files" />
      </PageHeader>
      <main>
        <PageIntro title="Loading…" />
      </main>
    </>
  )
}
