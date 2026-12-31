import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"
import styles from "./page-layout.module.css"

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className={styles.name}>
          Rewound
        </Link>
        <nav className={styles.nav}>
          <Link to="/import">Import</Link>
          <Link to="/help">Help</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        Rewound is an unofficial tool, not affiliated with Stremio, Netflix or Letterboxd.
      </footer>
    </div>
  )
}
