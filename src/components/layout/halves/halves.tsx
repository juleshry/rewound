import type { ReactNode } from "react"
import styles from "./halves.module.css"

/** Light and deep pink side by side, stacked when narrow. */
export function Halves({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <div className={styles.halves}>
      <section className={`${styles.half} ${styles.before}`}>{before}</section>
      <section className={`${styles.half} ${styles.after}`}>{after}</section>
    </div>
  )
}
