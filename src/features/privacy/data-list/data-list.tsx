import type { ReactNode } from "react"
import styles from "./data-list.module.css"

interface DataListProps {
  title: string
  /** One `li` per kind of data. */
  children: ReactNode
}

/** The data that stays on the device, or that leaves it. */
export function DataList({ title, children }: DataListProps) {
  return (
    <>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.items}>{children}</ul>
    </>
  )
}
