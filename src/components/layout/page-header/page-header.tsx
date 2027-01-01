import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import styles from "./page-header.module.css"

/** The site name, with the site links or the import steps on the other side. */
export function PageHeader({ children }: { children: ReactNode }) {
  return (
    <Container>
      <header className={styles.header}>
        <Link to="/" className={styles.name}>
          Rewound
        </Link>
        {children}
      </header>
    </Container>
  )
}
