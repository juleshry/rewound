import { createFileRoute } from "@tanstack/react-router"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { Prose } from "../../components/layout/prose/prose.tsx"

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({ meta: [{ title: "Privacy | Rewound" }] }),
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy" />
      <Prose>
        <ul>
          <li>
            Your export files are read in your browser and never uploaded. There is no backend,
            account or analytics.
          </li>
          <li>
            Titles are sent to Stremio's catalog to find matches, and approved changes are sent to
            your Stremio account.
          </li>
          <li>Rewound never asks for your Stremio, Netflix or Letterboxd password.</li>
        </ul>
      </Prose>
    </>
  )
}
