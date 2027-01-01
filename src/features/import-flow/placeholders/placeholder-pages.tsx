import { type ComponentType, useEffect, useState } from "react"
import { Container } from "#/components/layout/container/container.tsx"
import { Halves } from "#/components/layout/halves/halves.tsx"
import { PageIntro } from "#/components/layout/page-intro/page-intro.tsx"
import { SidebarLayout } from "#/components/layout/sidebar-layout/sidebar-layout.tsx"
import { Button, ButtonLink } from "#/components/ui/button/button.tsx"
import { ChangeRow, ChangeTable } from "#/components/ui/change-table/change-table.tsx"
import { PosterWall } from "#/components/ui/poster-wall/poster-wall.tsx"
import { ProgressStatus } from "#/components/ui/progress-status/progress-status.tsx"
import { useImport } from "../state/import-context.ts"
import type { ImportPageId } from "../state/import-steps.ts"
import {
  PLACEHOLDER_DECISIONS,
  PLACEHOLDER_LIBRARY,
  PLACEHOLDER_RECORDS,
  PLACEHOLDER_ROWS,
} from "./placeholder-data.ts"

// Stand-ins until each step is built. They only change what is in memory.
export const PLACEHOLDER_PAGES: Record<ImportPageId, ComponentType> = {
  files: FilesPlaceholder,
  match: MatchPlaceholder,
  connect: ConnectPlaceholder,
  compare: ComparePlaceholder,
  backup: BackupPlaceholder,
  import: ImportPlaceholder,
  result: ResultPlaceholder,
  restore: RestorePlaceholder,
}

/** In milliseconds, for all the titles. */
const MATCHING_DURATION = 2800

function NotBuilt() {
  return <p>This step isn’t ready yet. It uses invented titles, and nothing is sent or written.</p>
}

function FilesPlaceholder() {
  const { state, dispatch } = useImport()
  return (
    <>
      <PageIntro title="Add your exports">
        <NotBuilt />
        <Button
          onClick={() =>
            dispatch({
              type: "files_changed",
              records: PLACEHOLDER_RECORDS,
              netflix_profile: null,
            })
          }
        >
          Use invented titles
        </Button>
        {state.records.length > 0 && (
          <ButtonLink to="/import" search={{ step: "match" }} variant="outlined">
            Find my titles
          </ButtonLink>
        )}
      </PageIntro>
      <Halves before={<h2>Letterboxd</h2>} after={<h2>Netflix</h2>} />
    </>
  )
}

function MatchPlaceholder() {
  const { state, dispatch } = useImport()
  // How many were found when the search was last started, or null while it is stopped.
  const [started_from, setStartedFrom] = useState<number | null>(null)
  const found = state.decisions.size
  const total = state.records.length

  // Like the real search, answers arrive a few at a time.
  useEffect(() => {
    if (started_from === null) return
    const decisions = [...PLACEHOLDER_DECISIONS]
    const remaining = total - started_from
    const duration = MATCHING_DURATION * (remaining / total)
    const start_time = performance.now()
    const first = started_from
    let sent = first
    let frame = requestAnimationFrame(sendNext)

    function sendNext(now: number) {
      const progress = Math.min(1, (now - start_time) / duration)
      const target = first + Math.floor(remaining * easeInOut(progress))
      if (target > sent) {
        dispatch({ type: "titles_decided", decisions: new Map(decisions.slice(sent, target)) })
        sent = target
      }
      if (progress < 1) frame = requestAnimationFrame(sendNext)
    }

    return () => cancelAnimationFrame(frame)
  }, [started_from, total, dispatch])

  return (
    <>
      <PageIntro title={`Found ${found} of ${total} titles`}>
        <NotBuilt />
        {found < total ? (
          <Button onClick={() => setStartedFrom(started_from === null ? found : null)}>
            {started_from === null ? "Match them all" : "Stop"}
          </Button>
        ) : (
          <ButtonLink to="/import" search={{ step: "connect" }}>
            Continue
          </ButtonLink>
        )}
      </PageIntro>
      <Container>
        <PosterWall done={found} total={total} label="Titles found" />
      </Container>
    </>
  )
}

function ConnectPlaceholder() {
  const { state, dispatch } = useImport()
  return (
    <PageIntro title="Connect Stremio">
      <NotBuilt />
      <Button
        onClick={() =>
          dispatch({
            type: "library_read",
            session: { auth_key: "" },
            library: PLACEHOLDER_LIBRARY,
          })
        }
      >
        Use an invented library
      </Button>
      {state.library && (
        <ButtonLink to="/import" search={{ step: "compare" }} variant="outlined">
          Compare
        </ButtonLink>
      )}
    </PageIntro>
  )
}

function ComparePlaceholder() {
  const { state, dispatch } = useImport()
  return (
    <SidebarLayout
      title="Before and after"
      side={
        <>
          <NotBuilt />
          <ButtonLink to="/import" search={{ step: "backup" }} wide>
            Back up my library
          </ButtonLink>
        </>
      }
    >
      <ChangeTable label="Changes" selectable>
        {PLACEHOLDER_ROWS.map((row) => (
          <ChangeRow
            key={row.imdb_id}
            {...row}
            select={{
              label: `Import ${row.title}`,
              checked: !state.unticked_ids.has(row.imdb_id),
              onChange: (ticked) => dispatch({ type: "row_ticked", imdb_id: row.imdb_id, ticked }),
            }}
          />
        ))}
      </ChangeTable>
    </SidebarLayout>
  )
}

function BackupPlaceholder() {
  const { state, dispatch } = useImport()
  return (
    <PageIntro title="Last stop before anything changes">
      <NotBuilt />
      <Button variant="outlined" onClick={() => dispatch({ type: "backup_created" })}>
        Create a backup
      </Button>
      <label>
        <input
          type="checkbox"
          disabled={!state.backup}
          checked={state.backup?.confirmed ?? false}
          onChange={(event) =>
            dispatch({ type: "backup_confirmed", confirmed: event.target.checked })
          }
        />{" "}
        I’ve saved my backup
      </label>
      <Button
        disabled={!state.backup?.confirmed}
        onClick={() => dispatch({ type: "import_started" })}
      >
        Import
      </Button>
    </PageIntro>
  )
}

function ImportPlaceholder() {
  const { state, dispatch } = useImport()
  const total = state.records.length
  return (
    <>
      <PageIntro title="Writing your titles">
        <NotBuilt />
        <Button
          onClick={() =>
            dispatch({
              type: "import_ended",
              written_ids: PLACEHOLDER_ROWS.map(({ imdb_id }) => imdb_id),
              differing_ids: [],
              library: PLACEHOLDER_LIBRARY,
            })
          }
        >
          Finish
        </Button>
        <ProgressStatus>Pretending to write</ProgressStatus>
      </PageIntro>
      <Container>
        <PosterWall done={Math.floor(total / 2)} total={total} label="Titles written" />
      </Container>
    </>
  )
}

function ResultPlaceholder() {
  return (
    <SidebarLayout
      title="After the import"
      side={
        <>
          <NotBuilt />
          <ButtonLink to="/import" search={{ step: "restore" }} variant="text">
            Restore my backup
          </ButtonLink>
        </>
      }
    >
      <ChangeTable label="Results" columns={{ before: "Expected", after: "In Stremio now" }}>
        {PLACEHOLDER_ROWS.map(({ after, ...row }) => (
          <ChangeRow key={row.imdb_id} {...row} before={after} after={after} reason={null} />
        ))}
      </ChangeTable>
    </SidebarLayout>
  )
}

function RestorePlaceholder() {
  return (
    <SidebarLayout
      title="Go back to your backup"
      side={
        <>
          <NotBuilt />
          <ButtonLink to="/import" search={{ step: "result" }} variant="outlined" wide>
            Leave it as it is
          </ButtonLink>
        </>
      }
    >
      <ChangeTable label="Changes" columns={{ before: "In Stremio now", after: "After restoring" }}>
        {PLACEHOLDER_ROWS.map(({ before, after, ...row }) => (
          <ChangeRow
            key={row.imdb_id}
            {...row}
            before={after}
            after={before}
            reason="As it was in your backup"
          />
        ))}
      </ChangeTable>
    </SidebarLayout>
  )
}

/** Starts and ends gently. */
function easeInOut(progress: number): number {
  return progress < 0.5 ? 2 * progress ** 2 : 1 - 2 * (1 - progress) ** 2
}
