import { expect, test } from "vite-plus/test"
import { fetchTrendingFilms, FILM_COUNT, rankFilms } from "./trending.ts"

const NOW = new Date("2030-06-15T12:00:00Z")
const RECENT = "2030-01-01T00:00:00.000Z"
const OLD = "1990-01-01T00:00:00.000Z"

function inventFilms(count: number, first = 1) {
  return Array.from({ length: count }, (_, index) => ({
    id: `tt${first + index}`,
    released: RECENT,
  }))
}

/** Answers like the catalog and the image host, without the network. */
function fakeRequest(list: () => Response, posterFor = (_url: string) => new Response()) {
  return async (url: string) => (url.endsWith("top.json") ? list() : posterFor(url))
}

test("puts films of the past 12 months first and keeps the list's order", () => {
  const films = [
    { id: "tt1", released: OLD },
    { id: "tt2", released: "2030-06-15T00:00:00.000Z" },
    { id: "tt3", released: "2030-06-16T00:00:00.000Z" },
    { id: "tt4", released: "2029-06-16T00:00:00.000Z" },
    { id: "tt5", released: "2029-06-15T00:00:00.000Z" },
    { id: "tt6", released: null },
    { id: "tt7" },
    { id: "tt8", released: "soon" },
  ]
  expect(rankFilms(films, NOW)).toEqual(["tt2", "tt4", "tt1", "tt3", "tt5", "tt6", "tt7", "tt8"])
})

test("leaves out repeated films and anything that isn't an IMDb ID", () => {
  const ids = ["tt1", "tt1", "tt", "1", "tt2/../x", "xtt3", "tt4\n", "tt5"]
  expect(
    rankFilms(
      ids.map((id) => ({ id, released: RECENT })),
      NOW,
    ),
  ).toEqual(["tt1", "tt5"])
})

test("fills the gaps with older films", async () => {
  const films = [{ id: "tt900", released: OLD }, ...inventFilms(FILM_COUNT - 1)]
  const request = fakeRequest(() => Response.json({ metas: films }))
  const film_ids = await fetchTrendingFilms(NOW, request)
  expect(film_ids).toHaveLength(FILM_COUNT)
  expect(film_ids.at(-1)).toBe("tt900")
})

test("replaces films whose poster is missing or fails to load", async () => {
  const request = fakeRequest(
    () => Response.json({ metas: inventFilms(FILM_COUNT + 3) }),
    (url) => {
      if (url.includes("/tt1/")) throw new TypeError("Network error")
      return new Response(null, { status: url.includes("/tt2/") ? 404 : 200 })
    },
  )
  const expected = inventFilms(FILM_COUNT, 3).map(({ id }) => id)
  expect(await fetchTrendingFilms(NOW, request)).toEqual(expected)
})

test.each([
  ["the request fails", () => new Response(null, { status: 503 })],
  [
    "the network is down",
    () => {
      throw new TypeError("Network error")
    },
  ],
  ["the answer isn't a list of films", () => Response.json({ error: "Not found" })],
  ["the list is too short", () => Response.json({ metas: inventFilms(FILM_COUNT - 1) })],
])("throws when %s", async (_case, list) => {
  await expect(fetchTrendingFilms(NOW, fakeRequest(list))).rejects.toThrow()
})
