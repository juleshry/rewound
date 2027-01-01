import { titleKey } from "#/sources/source-record.ts"
import { type ImportState, selectedRecords } from "./import-state.ts"

export const IMPORT_STEPS = [
  { id: "files", label: "Choose files" },
  { id: "match", label: "Match titles" },
  { id: "connect", label: "Connect" },
  { id: "compare", label: "Compare" },
  { id: "backup", label: "Back up" },
  { id: "import", label: "Import" },
] as const

/** The result and restore pages come after the last step, and show under it. */
const PAGES = [...IMPORT_STEPS.map(({ id }) => id), "result", "restore"] as const

export type ImportStep = (typeof IMPORT_STEPS)[number]["id"]
export type ImportPageId = (typeof PAGES)[number]

export function isImportPageId(value: unknown): value is ImportPageId {
  return PAGES.some((page) => page === value)
}

export function isLaterPage(page: ImportPageId, other: ImportPageId): boolean {
  return PAGES.indexOf(page) > PAGES.indexOf(other)
}

export function stepOfPage(page: ImportPageId): ImportStep {
  return page === "result" || page === "restore" ? "import" : page
}

/**
 * How many steps are done, from the first. Going back to an earlier step keeps the later ones,
 * as long as what they produced is still there.
 */
export function countStepsDone(state: ImportState, page: ImportPageId): number {
  if (page === "result" || page === "restore") return IMPORT_STEPS.length
  const current_index = IMPORT_STEPS.findIndex(({ id }) => id === page)
  const first_to_do = IMPORT_STEPS.findIndex(({ id }) => !hasResultOf(state, id))
  return Math.max(current_index, first_to_do)
}

/** The page to show when `requested` is opened: another one if its data is missing. */
export function resolvePage(state: ImportState, requested: ImportPageId): ImportPageId {
  if (state.run?.status === "running") return "import"
  // The import page only exists while writing. Going back to it later shows what it did.
  if (requested === "import") return state.run ? "result" : "files"
  return hasDataFor(state, requested) ? requested : "files"
}

function hasDataFor(state: ImportState, page: Exclude<ImportPageId, "import">): boolean {
  switch (page) {
    case "files":
      return true
    case "match":
      return selectedRecords(state).length > 0
    case "connect":
      return allTitlesLookedUp(state)
    case "compare":
    case "backup":
      return allTitlesLookedUp(state) && state.library !== null
    case "result":
    case "restore":
      return state.run !== null
  }
}

function hasResultOf(state: ImportState, step: ImportStep): boolean {
  switch (step) {
    case "files":
      return selectedRecords(state).length > 0
    case "match":
      return allTitlesLookedUp(state)
    case "connect":
      return state.library !== null
    case "compare":
      return state.backup !== null
    case "backup":
      return state.backup?.confirmed ?? false
    case "import":
      // Only the result page follows it.
      return false
  }
}

function allTitlesLookedUp(state: ImportState): boolean {
  const records = selectedRecords(state)
  return records.length > 0 && records.every((record) => state.decisions.has(titleKey(record)))
}
