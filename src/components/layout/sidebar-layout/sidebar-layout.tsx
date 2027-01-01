import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import styles from "./sidebar-layout.module.css"

interface SidebarLayoutProps {
  title: string
  side: ReactNode
  children: ReactNode
}

/** Page heading and actions in a narrow column, with the content beside it. */
export function SidebarLayout({ title, side, children }: SidebarLayoutProps) {
  return (
    <Container>
      <div className={styles.layout}>
        <div className={styles.side}>
          <h1 className={styles.title} tabIndex={-1}>
            {title}
          </h1>
          {side}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </Container>
  )
}
