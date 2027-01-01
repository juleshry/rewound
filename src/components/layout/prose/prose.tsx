import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import styles from "./prose.module.css"

/** Headings, paragraphs and lists, spaced for reading. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Container>
      <div className={styles.prose}>{children}</div>
    </Container>
  )
}
