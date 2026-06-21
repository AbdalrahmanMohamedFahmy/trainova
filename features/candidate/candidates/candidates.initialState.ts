import type { CandidatesState } from "./candidates.types";

// ============================================================
// INITIAL STATE
// ============================================================

export const initialState: CandidatesState = {
  list: [],
  filters: {
    pageNumber: 1,
    pageSize: 10,
  },
  count: 0,
  totalCount: 0,
  isLoading: false,
  error: null,
  isMutating: false,
  mutationError: null,
};