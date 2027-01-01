import { createContext, type ReactNode, use } from "react"
import styles from "./change-table.module.css"
import { Poster } from "../poster/poster.tsx"

interface Columns {
  before: string
  after: string
}

interface ChangeTableProps {
  /** Names the table for screen readers. */
  label: string
  columns?: Columns
  /** Adds a first column for each row's `select` checkbox. */
  selectable?: boolean
  children: ReactNode
}

interface ChangeRowProps {
  title: string
  detail: string
  imdb_id: string | null
  before: ReactNode
  after: ReactNode
  reason?: ReactNode
  select?: { label: string; checked: boolean; onChange: (checked: boolean) => void }
}

const DEFAULT_COLUMNS: Columns = { before: "Before", after: "After" }
const TableContext = createContext({ columns: DEFAULT_COLUMNS, selectable: false })

export function ChangeTable({
  label,
  columns = DEFAULT_COLUMNS,
  selectable = false,
  children,
}: ChangeTableProps) {
  return (
    <div className={styles.scroller}>
      <table className={styles.table} aria-label={label}>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className={styles.select}>
                <span className="visually-hidden">Import</span>
              </th>
            )}
            <th scope="col" className={styles.title}>
              Title
            </th>
            <th scope="col" className={styles.before}>
              {columns.before}
            </th>
            <th scope="col" className={styles.after}>
              {columns.after}
            </th>
          </tr>
        </thead>
        <tbody>
          <TableContext value={{ columns, selectable }}>{children}</TableContext>
        </tbody>
      </table>
    </div>
  )
}

export function ChangeRow({
  title,
  detail,
  imdb_id,
  before,
  after,
  reason,
  select,
}: ChangeRowProps) {
  const { columns, selectable } = use(TableContext)

  return (
    <tr data-left-out={select?.checked === false || undefined}>
      {selectable && (
        <td className={styles.select}>
          {select && (
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                aria-label={select.label}
                checked={select.checked}
                onChange={(event) => select.onChange(event.target.checked)}
              />
            </label>
          )}
        </td>
      )}
      {/* The rule doesn't see the title, nested too deep. */}
      {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
      <th scope="row">
        <div className={styles.film}>
          <div className={styles.poster}>
            <Poster imdb_id={imdb_id} />
          </div>
          <div>
            <span className={styles.name}>{title}</span>
            <span className={styles.detail}>{detail}</span>
          </div>
        </div>
      </th>
      <td className={styles.before}>
        <span className={styles.label}>{columns.before}</span>
        {before}
      </td>
      <td className={styles.after}>
        <span className={styles.label}>{columns.after}</span>
        <span className={styles.result}>{after}</span>
        {reason && <span className={styles.reason}>{reason}</span>}
      </td>
    </tr>
  )
}
