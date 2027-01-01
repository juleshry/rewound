import type { MatchDecision } from "#/matching/match-decision.ts"
import { type SourceRecord, titleKey } from "#/sources/source-record.ts"
import type { LibraryItem } from "#/stremio/library-item.ts"

// Invented data for the steps that aren't built yet. Delete it with the last placeholder.
export const PLACEHOLDER_ROWS = [
  {
    imdb_id: "tt18270542",
    title: "Ray Gunn",
    detail: "Film, 2026",
    before: "Stopped at 20:00",
    after: "Resume at 1:04:00",
    reason: "Netflix is further along",
  },
  {
    imdb_id: "tt12042730",
    title: "Project Hail Mary",
    detail: "Film, 2026",
    before: "Not in library",
    after: "Watched, 3 Apr 2026",
    reason: "Letterboxd rating, so the date is when you rated it",
  },
  {
    imdb_id: "tt0",
    title: "A film without a poster",
    detail: "Film, 2024",
    before: "Not in library",
    after: "In library, unwatched",
    reason: "Letterboxd watchlist",
  },
]

export const PLACEHOLDER_RECORDS: SourceRecord[] = Array.from({ length: 240 }, (_, index) => ({
  source: "letterboxd",
  kind: "film",
  title: `Invented film ${index + 1}`,
  year: 2000,
  profile: null,
}))

export const PLACEHOLDER_DECISIONS: ReadonlyMap<string, MatchDecision> = new Map(
  PLACEHOLDER_RECORDS.map((record) => [titleKey(record), { kind: "undecided" }]),
)

export const PLACEHOLDER_LIBRARY: LibraryItem[] = [{ _id: "tt18270542" }]
