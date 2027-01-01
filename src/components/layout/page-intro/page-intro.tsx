import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import styles from "./page-intro.module.css"

/** Page heading at full width, with a short text beside it. */
export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Container>
      <div className={styles.intro}>
        <h1 className={styles.title} tabIndex={-1}>
          {title}
        </h1>
        {children && <div className={styles.text}>{children}</div>}
      </div>
    </Container>
  )
}
