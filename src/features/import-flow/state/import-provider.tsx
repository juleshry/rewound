import { type ShouldBlockFn, useBlocker } from "@tanstack/react-router"
import { type ReactNode, useMemo, useReducer } from "react"
import { ImportContext } from "./import-context.ts"
import { importReducer, INITIAL_STATE } from "./import-state.ts"

/** Holds the import above the routes, so that reading the help page doesn't lose it. */
export function ImportProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(importReducer, INITIAL_STATE)
  const value = useMemo(() => ({ state, dispatch }), [state])
  const is_running = state.run?.status === "running"
  const has_unfinished_work = state.records.length > 0 && state.run?.status !== "ended"

  useBlocker({
    shouldBlockFn: (locations) => is_running && !leadsToRun(locations),
    enableBeforeUnload: is_running || has_unfinished_work,
  })

  return <ImportContext value={value}>{children}</ImportContext>
}

// Showing the import, then its result, is the only way forward while it runs.
const leadsToRun = (({ next }) => {
  const { step } = next.search as { step?: unknown }
  return next.pathname === "/import" && (step === "import" || step === "result")
}) satisfies ShouldBlockFn
