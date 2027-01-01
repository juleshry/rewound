import type { ReactNode } from "react"
import styles from "./export-steps.module.css"

interface ExportStepsProps {
  /** Lets other pages link straight to this service. */
  id: string
  service: string
  timing: string
  /** One `li` per step. */
  steps: ReactNode
  /** Shown under the steps. */
  children?: ReactNode
}

/** How to get one service's export, step by step. */
export function ExportSteps({ id, service, timing, steps, children }: ExportStepsProps) {
  return (
    <div id={id} className={styles.service}>
      <h2 className={styles.title}>{service}</h2>
      <p className={styles.timing}>{timing}</p>
      <ol className={styles.steps}>{steps}</ol>
      {children}
    </div>
  )
}
