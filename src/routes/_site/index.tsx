import { createFileRoute } from "@tanstack/react-router"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { ButtonLink } from "../../components/ui/button/button.tsx"

export const Route = createFileRoute("/_site/")({ component: HomePage })

function HomePage() {
  return (
    <PageIntro title="Import your Netflix and Letterboxd history into Stremio">
      <p>
        Rewound reads your exports in your browser and shows what would change in your Stremio
        library. Nothing is written until you approve it.
      </p>
      <ButtonLink to="/import">Start an import</ButtonLink>
    </PageIntro>
  )
}
