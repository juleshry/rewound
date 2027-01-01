import { useState } from "react"
import { DrawnPoster } from "./drawn-poster.tsx"
import styles from "./poster.module.css"

interface PosterProps {
  imdb_id: string | null
}

/**
 * The real poster, over a drawn one that shows while it loads or if it fails.
 * It has no text alternative, so always put the title next to it.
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

function isImdbId(id: string): boolean {
  return /^tt\d+$/.test(id)
}
