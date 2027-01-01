import { writeFileSync } from "node:fs"
import { fetchTrendingFilms } from "./trending.ts"

// The list is fixed at build time, so that every visitor sees the same films and no browser asks
// Stremio's catalog for them. A server route would work too, but it's a lot to run for one list.
const output_file = "src/features/home/trending-films.json"

// Anything that fails throws here, before the file is touched.
const film_ids = await fetchTrendingFilms(new Date())
writeFileSync(output_file, `${JSON.stringify(film_ids, null, 2)}\n`)
console.log(`Wrote ${film_ids.length} films to ${output_file}`)
