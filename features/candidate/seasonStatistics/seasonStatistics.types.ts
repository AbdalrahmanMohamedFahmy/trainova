// ============================================================
// TYPES
// ============================================================

export interface SeasonStatistic {
  id: string;
  candidateId: string;
  season: string;
  league: string;
  goals: number;
  assists: number;
  matches: number;
  passAccuracy: number;
  shotsPer90: number;
  xgPer90: number;
  totalCount: number;
}

export interface FetchSeasonStatisticsParams {
  candidateId: string;
}

export interface AddSeasonStatisticPayload {
  candidateId: string;
  season: string;
  league: string;
  goals: number;
  assists: number;
  matches: number;
  passAccuracy: number;
  shotsPer90: number;
  xgPer90: number;
}

export interface DeleteSeasonStatisticPayload {
  candidateId: string;
  seasonId: string;
}

export interface CandidateSeasonStatisticsState {
  list: SeasonStatistic[];
  count: number;
  isLoading: boolean;
  error: string | null;
  isMutating: boolean;
  mutationError: string | null;
  currentCandidateId: string | null; // ⬅️ جديد
}