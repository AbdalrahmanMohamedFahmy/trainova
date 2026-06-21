import type { CandidateSeasonStatisticsState } from "./seasonStatistics.types";

// ============================================================
// INITIAL STATE
// ============================================================

export const initialState: CandidateSeasonStatisticsState = {
  list: [],
  count: 0,
  isLoading: false,
  error: null,
  isMutating: false,
  mutationError: null,
  currentCandidateId: null, // ⬅️ جديد
};