import styles from "./netflix-files-table.module.css"

const ROWS = [
  { content: "Titles and dates", quick_list: "Yes", full_export: "Yes" },
  { content: "Resume positions", quick_list: "No", full_export: "Yes" },
  { content: "Thumbs up and down", quick_list: "No", full_export: "Yes" },
  { content: "My List", quick_list: "No", full_export: "Yes" },
  { content: "Ready", quick_list: "At once", full_export: "Within 30 days" },
]

/** What each of Netflix's two files contains. */
export function NetflixFilesTable() {
  return (
    <table className={styles.table} aria-label="Netflix’s quick list and full export compared">
      <thead>
        <tr>
          <th scope="col">What’s in it</th>
          <th scope="col" className={styles.quick}>
            Quick list
          </th>
          <th scope="col" className={styles.full}>
            Full export
          </th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map(({ content, quick_list, full_export }) => (
          <tr key={content}>
            <th scope="row">{content}</th>
            <td className={styles.quick}>
              <span className={styles.label}>Quick list</span>
              {quick_list}
            </td>
            <td className={styles.full}>
              <span className={styles.label}>Full export</span>
              {full_export}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
