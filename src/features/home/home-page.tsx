import { Container } from "../../components/layout/container/container.tsx"
import { Halves } from "../../components/layout/halves/halves.tsx"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { ButtonLink } from "../../components/ui/button/button.tsx"
import styles from "./home-page.module.css"
import { Shelf } from "./shelf/shelf.tsx"
import trending_films from "./trending-films.json"

// Places on the shelf that are already filled before the import.
const PLACES_BEFORE = new Set([2, 8])

export function HomePage() {
  return (
    <>
      <PageIntro title="Your films are on Netflix and Letterboxd. Bring them to Stremio.">
        <p>
          Rewound reads both exports in your browser and shows your library before and after.
          Approve it, and only then is anything written.
        </p>
        <ButtonLink to="/import">Start an import</ButtonLink>
      </PageIntro>
      <Halves
        before={
          <Shelf
            title="Before"
            note="Your Stremio library today"
            places={trending_films.map((film_id, place) => ({
              film_id,
              state: PLACES_BEFORE.has(place) ? "kept" : "empty",
            }))}
          />
        }
        after={
          <Shelf
            title="After"
            note="With everything you’ve watched"
            places={trending_films.map((film_id, place) => ({
              film_id,
              state: PLACES_BEFORE.has(place) ? "kept" : "added",
            }))}
          />
        }
      />
      <Container>
        <div className={styles.promises}>
          <div>
            <h3>Your files stay here</h3>
            <p>
              Exports are read on this device and never uploaded. Only titles are sent, to Stremio’s
              catalog, to find matches.
            </p>
          </div>
          <div>
            <h3>You approve every change</h3>
            <p>Untick a title, fix a match, or stop. Nothing is written before you say so.</p>
          </div>
          <div>
            <h3>There’s a way back</h3>
            <p>You save a copy of your library before importing, and can restore from it later.</p>
          </div>
        </div>
      </Container>
    </>
  )
}
