import { ARTWORKS } from "./artworks.tsx"
import styles from "./poster.module.css"

/** Decorative poster art. The same seed always gives the same drawing. */
export function DrawnPoster({ seed }: { seed: string }) {
  return (
    <svg className={styles.drawn} viewBox="0 0 100 150" aria-hidden="true">
      {ARTWORKS[pickArtwork(seed)]}
    </svg>
  )
}

function pickArtwork(seed: string): number {
  let hash = 0
  for (const character of seed) hash = (hash * 31 + character.charCodeAt(0)) % 65_521
  return hash % ARTWORKS.length
}
