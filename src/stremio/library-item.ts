/** A library item exactly as Stremio returned it. Unknown fields must survive a write. */
export interface LibraryItem {
  _id: string
  [field: string]: unknown
}
