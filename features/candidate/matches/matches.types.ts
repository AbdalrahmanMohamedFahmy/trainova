// ============================================================
// TYPES
// ============================================================

export interface CandidateMatch {
  id: string;
  candidateId: string;
  matchDate: string;
  matchName: string;
  goals: number;
  assists: number;
  rating: number;
  scoutNotes: string;
}

export interface FetchMatchesParams {
  candidateId: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface AddMatchPayload {
  candidateId: string;
  matchDate: string;
  matchName: string;
  goals: number;
  assists: number;
  rating: number;
  scoutNotes: string;
}

export interface DeleteMatchPayload {
  candidateId: string;
  matchId: string;
}

export interface CandidateMatchesState {
  list: CandidateMatch[];
  count: number;
  totalCount: number | null;
  isLoading: boolean;
  error: string | null;
  isMutating: boolean;
  mutationError: string | null;
}