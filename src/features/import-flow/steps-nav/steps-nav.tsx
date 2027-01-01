import { Link } from "@tanstack/react-router"
import { useImport } from "../state/import-context.ts"
import {
  countStepsDone,
  IMPORT_STEPS,
  type ImportPageId,
  stepOfPage,
} from "../state/import-steps.ts"
import styles from "./steps-nav.module.css"

/** How far the import is. Steps already done are links, until the import starts. */
export function StepsNav({ page }: { page: ImportPageId }) {
  const { state } = useImport()
  const current = stepOfPage(page)
  const done_count = countStepsDone(state, page)
  const all_done = done_count === IMPORT_STEPS.length

  return (
    <nav aria-label="Import steps" className={styles.nav}>
      <ol className={styles.steps}>
        {IMPORT_STEPS.map(({ id, label }, index) => {
          const is_current = id === current
          const is_done = index < done_count
          const shows_tick = is_done && (!is_current || all_done)
          const marker_state = shows_tick ? "done" : is_current ? "current" : "to-do"
          const text = (
            <span className={styles.label} data-label={label}>
              {label}
              {shows_tick && <span className="visually-hidden">, done</span>}
            </span>
          )

          return (
            <li
              key={id}
              className={styles.step}
              data-done={is_done || undefined}
              aria-current={is_current ? "step" : undefined}
            >
              {/* Outside the link, so it isn't replaced, and can animate, when the link appears. */}
              <span className={styles.marker} data-state={marker_state}>
                <Tick />
              </span>
              {is_done && !is_current && current !== "import" ? (
                <Link to="/import" search={{ step: id }} className={styles.link}>
                  {text}
                </Link>
              ) : (
                text
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className={styles.tick} aria-hidden="true">
      <path d="M4 10.5 8.3 15 16 5.5" />
    </svg>
  )
}
