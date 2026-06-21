import type { CandidateNotesState } from "./candidateNotes.types";

// ============================================================
// INITIAL STATE
// ============================================================

export const initialState: CandidateNotesState = {
  list: [],
  count: 0,
  isLoading: false,
  error: null,
  isMutating: false,
  mutationError: null,
};