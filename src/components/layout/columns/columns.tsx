import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import styles from "./columns.module.css"

/** Short texts side by side, one element each, stacked when narrow. */
export function Columns({ children }: { children: ReactNode }) {
  return (
    <Container>
      <div className={styles.columns}>{children}</div>
    </Container>
  )
}
