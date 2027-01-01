import type { MatchDecision } from "../../../matching/match-decision.ts"
import { type SourceRecord, titleKey } from "../../../sources/source-record.ts"
import type { LibraryItem } from "../../../stremio/library-item.ts"
import type { StremioSession } from "../../../stremio/session.ts"

interface Backup {
  library: LibraryItem[]
  confirmed: boolean
}

export type ImportRun =
  | { status: "running"; backup: Backup }
  | {
      status: "ended"
      /** The library from before this import, to restore from. */
      backup: Backup
      written_ids: string[]
      /** Null when the library couldn't be read back. */
      differing_ids: string[] | null
    }

export interface ImportState {
  /** Everything in the export files, from every Netflix profile. */
  records: SourceRecord[]
  netflix_profile: string | null
  /** By title key. A title with no entry hasn't been looked up. */
  decisions: ReadonlyMap<string, MatchDecision>
  session: StremioSession | null
  library: LibraryItem[] | null
  show_watched: boolean
  /** IMDb IDs of the rows left out of the import. */
  unticked_ids: ReadonlySet<string>
  backup: Backup | null
  run: ImportRun | null
}

export type ImportAction =
  | { type: "files_changed"; records: SourceRecord[]; netflix_profile: string | null }
  | { type: "titles_decided"; decisions: ReadonlyMap<string, MatchDecision> }
  | { type: "library_read"; session: StremioSession; library: LibraryItem[] }
  | { type: "visibility_changed"; show_watched: boolean }
  | { type: "row_ticked"; imdb_id: string; ticked: boolean }
  | { type: "backup_created" }
  | { type: "backup_confirmed"; confirmed: boolean }
  | { type: "import_started" }
  | {
      type: "import_ended"
      written_ids: string[]
      differing_ids: string[] | null
      /** The library read back afterwards, or null if that failed. */
      library: LibraryItem[] | null
    }

export const INITIAL_STATE: ImportState = {
  records: [],
  netflix_profile: null,
  decisions: new Map(),
  session: null,
  library: null,
  show_watched: true,
  unticked_ids: new Set(),
  backup: null,
  run: null,
}

export function importReducer(state: ImportState, action: ImportAction): ImportState {
  // What is being written was approved as it is, so nothing may change underneath it.
  if (state.run?.status === "running" && action.type !== "import_ended") return state

  switch (action.type) {
    case "files_changed": {
      const { records, netflix_profile } = action
      const next = { ...state, records, netflix_profile }
      const keys = new Set(selectedRecords(next).map(titleKey))
      const decisions = new Map([...state.decisions].filter(([key]) => keys.has(key)))
      return withoutConfirmation({ ...next, decisions })
    }
    case "titles_decided": {
      const decisions = new Map([...state.decisions, ...action.decisions])
      return withoutConfirmation({ ...state, decisions })
    }
    case "library_read":
      // A backup of the previous library no longer matches.
      return { ...state, session: action.session, library: action.library, backup: null }
    case "visibility_changed":
      return withoutConfirmation({ ...state, show_watched: action.show_watched })
    case "row_ticked": {
      const unticked_ids = new Set(state.unticked_ids)
      if (action.ticked) unticked_ids.delete(action.imdb_id)
      else unticked_ids.add(action.imdb_id)
      return withoutConfirmation({ ...state, unticked_ids })
    }
    case "backup_created":
      if (!state.library) return state
      return { ...state, backup: { library: state.library, confirmed: false } }
    case "backup_confirmed":
      if (!state.backup) return state
      return { ...state, backup: { ...state.backup, confirmed: action.confirmed } }
    case "import_started":
      if (!state.backup?.confirmed) return state
      return { ...state, run: { status: "running", backup: state.backup } }
    case "import_ended": {
      if (state.run?.status !== "running") return state
      const { written_ids, differing_ids, library } = action
      const run: ImportRun = {
        status: "ended",
        backup: state.run.backup,
        written_ids,
        differing_ids,
      }
      // Another import needs a backup of the library as it is now.
      return { ...state, library, backup: null, run }
    }
  }
}

/** The records to import: everything except the other Netflix profiles. */
export function selectedRecords({
  records,
  netflix_profile,
}: Pick<ImportState, "records" | "netflix_profile">): SourceRecord[] {
  return records.filter(({ profile }) => profile === null || profile === netflix_profile)
}

function withoutConfirmation(state: ImportState): ImportState {
  return state.backup ? { ...state, backup: { ...state.backup, confirmed: false } } : state
}
