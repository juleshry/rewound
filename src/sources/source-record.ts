/** One title or episode read from an export. */
export interface SourceRecord {
  source: "letterboxd" | "netflix"
  kind: "film" | "series"
  title: string
  year: number | null
  /** Netflix only: exports hold every profile of the account. */
  profile: string | null
}

/** Identifies a title to look up. Records with the same key share one match. */
export function titleKey({ kind, title, year }: SourceRecord): string {
  return JSON.stringify([kind, title, year])
}
