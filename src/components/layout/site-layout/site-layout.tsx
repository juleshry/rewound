import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { Container } from "../container/container.tsx"
import { PageHeader } from "../page-header/page-header.tsx"
import styles from "./site-layout.module.css"

/** Header, footer and disclaimer around every page except the import. */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <PageHeader>
        <nav className={styles.nav} aria-label="Site">
          <Link to="/help">Get your exports</Link>
          <Link to="/privacy">Privacy</Link>
          <a href="https://github.com/juleshry/rewound">Source code</a>
        </nav>
      </PageHeader>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <Container>
          <p>Rewound is unofficial and not affiliated with Stremio, Netflix or Letterboxd.</p>
        </Container>
      </footer>
    </div>
  )
}
