import type { ReactNode } from "react"
import styles from "./container.module.css"

/** Centres its content and keeps it at most 1280 px wide. */
export function Container({ children }: { children: ReactNode }) {
  return <div className={styles.container}>{children}</div>
}
