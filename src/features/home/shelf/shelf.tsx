import { useEffect, useRef } from "react"
import { Poster } from "#/components/ui/poster/poster.tsx"
import styles from "./shelf.module.css"
import { createShine } from "./shine/shine.ts"
import { useSeen } from "./use-seen.ts"

export interface Place {
  film_id: string
  /**
   * "added" posters arrive one by one when the shelf comes into view.
   * "empty" places only hint at their poster under the mouse.
   */
  state: "empty" | "kept" | "added"
}

// Lets the first posters arrive before the light reaches them.
const BEAM_DELAY = 450

interface ShelfProps {
  title: string
  note: string
  places: Place[]
}

/** A decorative library: a poster in each filled place, an outline in the others. */
export function Shelf({ title, note, places }: ShelfProps) {
  const [places_ref, is_seen] = useSeen<HTMLDivElement>()
  const canvas_ref = useRef<HTMLCanvasElement>(null)
  const has_beam = is_seen && places.some(({ state }) => state === "added")

  useEffect(() => {
    if (!canvas_ref.current || !places_ref.current) return
    const shine = createShine(canvas_ref.current, places_ref.current)
    const timer = has_beam ? setTimeout(shine.startBeam, BEAM_DELAY) : undefined
    return () => {
      clearTimeout(timer)
      shine.dispose()
    }
  }, [places_ref, has_beam])

  return (
    <>
      <div className={styles.heading}>
        <h2 className={styles.title}>{title}</h2>
        <p>{note}</p>
      </div>
      <div className={styles.shelf}>
        <div ref={places_ref} className={`${styles.places} ${is_seen ? styles.seen : ""}`}>
          {places.map(({ film_id, state }) => (
            <div key={film_id} className={styles.place}>
              {state !== "kept" && <Outline />}
              <div className={styles[state]} data-poster={state === "empty" ? undefined : ""}>
                <Poster imdb_id={film_id} />
              </div>
            </div>
          ))}
        </div>
        <canvas ref={canvas_ref} className={styles.shine} aria-hidden="true" />
      </div>
    </>
  )
}

function Outline() {
  return (
    <svg className={styles.outline} viewBox="0 0 100 150" aria-hidden="true">
      <rect x="1" y="1" width="98" height="148" />
    </svg>
  )
}
