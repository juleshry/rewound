import { createFileRoute, Outlet } from "@tanstack/react-router"
import { SiteLayout } from "../components/layout/site-layout/site-layout.tsx"

export const Route = createFileRoute("/_site")({ component: SitePages })

function SitePages() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  )
}
