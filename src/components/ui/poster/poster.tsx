import { useState } from "react"
import { isImdbId } from "#/matching/imdb-id.ts"
import { DrawnPoster } from "./drawn-poster.tsx"
import styles from "./poster.module.css"

interface PosterProps {
  imdb_id: string | null
}

/**
 * The real poster, over a drawn one that shows while it loads or if it fails.
 * It comes straight from Stremio's image host, which browsers cache, so the site keeps no copies.
 * It has no text alternative, so put the title next to it unless it is only decoration.
 */
export function Poster({ imdb_id }: PosterProps) {
  const [failed_id, setFailedId] = useState<string | null>(null)
  const has_image = imdb_id !== null && isImdbId(imdb_id) && imdb_id !== failed_id

  return (
    <div className={styles.poster}>
      <DrawnPoster seed={imdb_id ?? ""} />
      {has_image && (
        <img
          key={imdb_id}
          className={styles.image}
          src={`https://images.metahub.space/poster/small/${imdb_id}/img`}
          alt=""
          loading="lazy"
          onError={() => setFailedId(imdb_id)}
        />
      )}
    </div>
  )
}
