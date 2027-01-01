import { describe, expect, test } from "vite-plus/test"
import { type SourceRecord, titleKey } from "../../../sources/source-record.ts"
import {
  type ImportAction,
  importReducer,
  type ImportState,
  INITIAL_STATE,
} from "./import-state.ts"
import { resolvePage } from "./import-steps.ts"

const ALPHA = film("Alpha")
const BETA = film("Beta")
const LIBRARY = [{ _id: "tt1", unknown_field: 1 }]
const READ_LIBRARY: ImportAction = {
  type: "library_read",
  session: { auth_key: "test" },
  library: LIBRARY,
}
const END_IMPORT: ImportAction = {
  type: "import_ended",
  written_ids: ["tt1"],
  differing_ids: [],
  library: [{ _id: "tt1" }, { _id: "tt2" }],
}

const matched = run(
  INITIAL_STATE,
  { type: "files_changed", records: [ALPHA, BETA], netflix_profile: null },
  { type: "titles_decided", decisions: decide(ALPHA, BETA) },
)
const confirmed = run(
  matched,
  READ_LIBRARY,
  { type: "backup_created" },
  { type: "backup_confirmed", confirmed: true },
)
const running = run(confirmed, { type: "import_started" })

test("changing the files keeps the matches of titles still present, and the library", () => {
  const state = run(confirmed, {
    type: "files_changed",
    records: [BETA, film("Gamma")],
    netflix_profile: null,
  })
  expect([...state.decisions.keys()]).toEqual([titleKey(BETA)])
  expect(state.library).toBe(LIBRARY)
})

test("another Netflix profile drops the matches of the previous one", () => {
  const records = [
    { ...ALPHA, profile: "Ana" },
    { ...BETA, profile: "Ben" },
  ]
  const state = run(
    INITIAL_STATE,
    { type: "files_changed", records, netflix_profile: "Ana" },
    { type: "titles_decided", decisions: decide(ALPHA) },
    { type: "files_changed", records, netflix_profile: "Ben" },
  )
  expect(state.decisions.size).toBe(0)
  expect(state.records).toBe(records)
})

test.each<ImportAction>([
  { type: "files_changed", records: [ALPHA], netflix_profile: null },
  { type: "titles_decided", decisions: new Map([[titleKey(ALPHA), { kind: "none" }]]) },
  { type: "visibility_changed", show_watched: false },
  { type: "row_ticked", imdb_id: "tt1", ticked: false },
])("$type asks to confirm the backup again, and blocks the import", (action) => {
  const state = run(confirmed, action)
  expect(state.backup).toEqual({ library: LIBRARY, confirmed: false })
  expect(run(state, { type: "import_started" }).run).toBeNull()
})

test("reading the library again needs a new backup", () => {
  expect(run(confirmed, READ_LIBRARY).backup).toBeNull()
})

test("nothing changes while the import runs", () => {
  expect(run(running, { type: "row_ticked", imdb_id: "tt1", ticked: false })).toBe(running)
  expect(run(running, READ_LIBRARY)).toBe(running)
})

test("after an import, the old library can be restored but not imported over again", () => {
  const state = run(running, END_IMPORT)
  expect(state.run?.backup.library).toBe(LIBRARY)
  expect(state.library).toHaveLength(2)
  expect(run(state, { type: "import_started" }).run?.status).toBe("ended")
})

describe("opening a page", () => {
  test.each([
    ["nothing is loaded", INITIAL_STATE, "match", "files"],
    ["titles aren't all looked up", withOneMoreTitle(matched), "connect", "files"],
    ["titles are looked up", matched, "connect", "connect"],
    ["there is no library", matched, "compare", "files"],
    ["there is a library", confirmed, "compare", "compare"],
    ["the import hasn't started", confirmed, "import", "files"],
    ["there was no import", confirmed, "result", "files"],
    ["the import is running", running, "backup", "import"],
    ["the import has ended", run(running, END_IMPORT), "import", "result"],
  ] as const)("when %s", (_, state, requested, expected) => {
    expect(resolvePage(state, requested)).toBe(expected)
  })
})

function run(state: ImportState, ...actions: ImportAction[]): ImportState {
  return actions.reduce(importReducer, state)
}

function film(title: string): SourceRecord {
  return { source: "letterboxd", kind: "film", title, year: 2001, profile: null }
}

function decide(...records: SourceRecord[]) {
  return new Map(
    records.map((record) => [titleKey(record), { kind: "matched", imdb_id: "tt1" }] as const),
  )
}

function withOneMoreTitle(state: ImportState): ImportState {
  return run(state, {
    type: "files_changed",
    records: [...state.records, film("Gamma")],
    netflix_profile: null,
  })
}
