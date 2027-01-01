import { ButtonLink } from "../../components/ui/button/button.tsx"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { SiteLayout } from "../../components/layout/site-layout/site-layout.tsx"

export function NotFound() {
  return (
    <SiteLayout>
      <PageIntro title="Page not found">
        <p>There’s nothing at this address.</p>
        <ButtonLink to="/">Go to the home page</ButtonLink>
      </PageIntro>
    </SiteLayout>
  )
}
