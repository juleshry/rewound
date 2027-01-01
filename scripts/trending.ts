import { isImdbId } from "#/matching/imdb-id.ts"

interface CatalogFilm {
  id: string
  released?: string | null
}

type Request = (url: string, options?: RequestInit) => Promise<Response>

export const FILM_COUNT = 15

const LIST_URL = "https://v3-cinemeta.strem.io/catalog/movie/top.json"
const TIMEOUT = 30_000

/** IMDb IDs of popular films that have a poster. Throws if it can't find enough of them. */
export async function fetchTrendingFilms(now: Date, request: Request = fetch): Promise<string[]> {
  const response = await request(LIST_URL, { signal: AbortSignal.timeout(TIMEOUT) })
  if (!response.ok) throw new Error(`The list of popular films failed: ${response.status}`)
  const { metas }: { metas: CatalogFilm[] } = await response.json()

  const film_ids: string[] = []
  for (const id of rankFilms(metas, now)) {
    if (film_ids.length === FILM_COUNT) break
    if (await hasPoster(id, request)) film_ids.push(id)
  }
  if (film_ids.length < FILM_COUNT) {
    throw new Error(`Only ${film_ids.length} films with a poster, ${FILM_COUNT} needed`)
  }
  return film_ids
}

/** Films of the past 12 months first, then the others, both in the list's own order. */
export function rankFilms(films: CatalogFilm[], now: Date): string[] {
  const year_ago = new Date(now)
  year_ago.setUTCFullYear(year_ago.getUTCFullYear() - 1)

  const isRecent = ({ released }: CatalogFilm) => {
    const time = Date.parse(released ?? "")
    return time >= year_ago.getTime() && time <= now.getTime()
  }
  const usable = films.filter(({ id }) => isImdbId(id))
  const ranked = [...usable.filter(isRecent), ...usable.filter((film) => !isRecent(film))]
  return [...new Set(ranked.map(({ id }) => id))]
}

async function hasPoster(id: string, request: Request): Promise<boolean> {
  try {
    const response = await request(`https://images.metahub.space/poster/small/${id}/img`, {
      method: "HEAD",
      signal: AbortSignal.timeout(TIMEOUT),
    })
    return response.ok
  } catch {
    return false
  }
}
