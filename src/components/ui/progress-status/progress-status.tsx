import type { ReactNode } from "react"
import styles from "./progress-status.module.css"

/**
 * What is happening now. Screen readers announce each change, so describe the stage
 * and leave running counts to the poster wall.
 */
export function ProgressStatus({ children }: { children: ReactNode }) {
  return (
    <div className={styles.status}>
      <span className={styles.dot} aria-hidden="true" />
      <output>{children}</output>
    </div>
  )
}
