import { useId } from "react"
import { ARTWORKS } from "../poster/artworks.tsx"
import styles from "./poster-wall.module.css"
import { layOutWall } from "./wall-layout.ts"

interface PosterWallProps {
  done: number
  total: number
  /** What the progress is about, such as "Titles written". */
  label: string
}

const COLUMN_STEP = 24
const ROW_STEP = 35
const GAP = { x: 4, y: 5 }

/** One small drawn poster per title, filled in as the work finishes. */
export function PosterWall({ done, total, label }: PosterWallProps) {
  const id = useId()
  const { columns, posters, titles_per_poster } = layOutWall(total)
  const filled = done >= total ? posters : Math.floor(done / titles_per_poster)
  const width = columns * COLUMN_STEP - GAP.x
  const height = Math.max(1, Math.ceil(posters / columns)) * ROW_STEP - GAP.y

  return (
    <div>
      <progress className="visually-hidden" aria-label={label} max={total} value={done}>
        {done} of {total} titles
      </progress>
      <svg className={styles.wall} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <defs>
          {ARTWORKS.map((artwork, index) => (
            // The list never changes, so its index is a stable key.
            // oxlint-disable-next-line react/no-array-index-key
            <symbol key={index} id={`${id}-${index}`} viewBox="0 0 100 150">
              {artwork}
            </symbol>
          ))}
        </defs>
        {Array.from({ length: filled }, (_, index) => (
          <use
            key={index}
            href={`#${id}-${pickArtwork(index)}`}
            x={(index % columns) * COLUMN_STEP}
            y={Math.floor(index / columns) * ROW_STEP}
            width={COLUMN_STEP - GAP.x}
            height={ROW_STEP - GAP.y}
          />
        ))}
        <path className={styles.outline} d={outlinePath(filled, posters, columns)} />
      </svg>
      {titles_per_poster > 1 && (
        <p className={styles.note}>Each poster stands for {titles_per_poster} titles.</p>
      )}
    </div>
  )
}

function outlinePath(from: number, to: number, columns: number): string {
  return Array.from({ length: to - from }, (_, offset) => {
    const index = from + offset
    const x = (index % columns) * COLUMN_STEP + 0.5
    const y = Math.floor(index / columns) * ROW_STEP + 0.5
    return `M${x} ${y}h19v29h-19z`
  }).join("")
}

// Scatters the drawings, so that no pattern shows across rows.
function pickArtwork(index: number): number {
  return Math.floor(Math.abs(Math.sin(index + 1) * 10_000)) % ARTWORKS.length
}
