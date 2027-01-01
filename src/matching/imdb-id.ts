export function isImdbId(id: string): boolean {
  return /^tt\d+$/.test(id)
}
