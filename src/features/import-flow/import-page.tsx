import { Navigate } from "@tanstack/react-router"
import { useEffect, useRef, useState } from "react"
import { PageHeader } from "../../components/layout/page-header/page-header.tsx"
import { useImport } from "./state/import-context.ts"
import { type ImportPageId, isLaterPage, resolvePage } from "./state/import-steps.ts"
import { PLACEHOLDER_PAGES } from "./placeholders/placeholder-pages.tsx"
import { StepsNav } from "./steps-nav/steps-nav.tsx"
import styles from "./import-page.module.css"

export function ImportPage({ requested }: { requested: ImportPageId }) {
  const { state } = useImport()
  const page = resolvePage(state, requested)
  const main = useRef<HTMLElement>(null)
  const PageContent = PLACEHOLDER_PAGES[page]

  // Which way the page slides in. Unset for the first one, which doesn't move or take focus.
  const [shown, setShown] = useState<{ page: ImportPageId; came?: "forward" | "back" }>({ page })
  if (shown.page !== page) {
    setShown({ page, came: isLaterPage(page, shown.page) ? "forward" : "back" })
  }

  useEffect(() => {
    if (!shown.came) return
    // The router handles scrolling.
    main.current?.querySelector("h1")?.focus({ preventScroll: true })
  }, [shown])

  return (
    <>
      {page !== requested && <Navigate to="/import" search={{ step: page }} replace />}
      <PageHeader>
        <StepsNav page={page} />
      </PageHeader>
      <main ref={main} className={styles.main}>
        <div key={page} className={styles.page} data-came={shown.came}>
          <PageContent />
        </div>
      </main>
    </>
  )
}
