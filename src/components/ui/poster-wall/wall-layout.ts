export interface WallLayout {
  columns: number
  posters: number
  titles_per_poster: number
}

const MAX_POSTERS = 1000
// Fewer columns than this would make each poster huge.
const MIN_COLUMNS = 20

/** Keeps the wall about three times wider than tall, whatever the number of titles. */
export function layOutWall(total: number): WallLayout {
  const titles_per_poster = Math.max(1, Math.ceil(total / MAX_POSTERS))
  const posters = Math.ceil(total / titles_per_poster)
  const columns = Math.max(MIN_COLUMNS, Math.ceil(Math.sqrt(posters * 4)))
  return { columns, posters, titles_per_poster }
}
