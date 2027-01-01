import { createContext, type Dispatch, use } from "react"
import type { ImportAction, ImportState } from "./import-state.ts"

interface ImportContextValue {
  state: ImportState
  dispatch: Dispatch<ImportAction>
}

export const ImportContext = createContext<ImportContextValue | null>(null)

export function useImport(): ImportContextValue {
  const value = use(ImportContext)
  if (!value) throw new Error("useImport needs an ImportProvider")
  return value
}
