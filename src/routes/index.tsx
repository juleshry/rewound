import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/")({ component: HomePage })

function HomePage() {
  return (
    <>
      <h1>Import your Netflix and Letterboxd history into Stremio</h1>
      <p>
        Rewound reads your exports in your browser and shows what would change in your Stremio
        library. Nothing is written until you approve it.
      </p>
      <p>
        <Link to="/import">Start an import</Link>
      </p>
    </>
  )
}
