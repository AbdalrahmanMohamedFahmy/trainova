import type { CandidateMatchesState } from "./matches.types";

// ============================================================
// INITIAL STATE
// ============================================================

export const initialState: CandidateMatchesState = {
  list: [],
  count: 0,
  totalCount: null,
  isLoading: false,
  error: null,
  isMutating: false,
  mutationError: null,
};