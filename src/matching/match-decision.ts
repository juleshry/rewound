/** "none" is the user's "none of these". "undecided" titles still need review. */
export type MatchDecision =
  | { kind: "matched"; imdb_id: string }
  | { kind: "none" }
  | { kind: "undecided" }
