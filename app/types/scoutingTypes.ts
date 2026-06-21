export type ScoutStatus = 0 | 1 | 2 | 4 | 8 | 16;

export interface Candidate {
  id: string;
  fullName: string;
  age: number;
  currentTeamName: string | null;
  injuryRisk: number;
  performanceLevel: number;
  scoutRating: number;
  dateOfBirth: string;
  height: number;
  weight: number;
  preferredFoot: string | null;
  nationality: string | null;
  contractEnd: string | null;
  marketValue: number;
  agent: string | null;
  pace: number;
  shooting: number;
  dribbling: number;
  passing: number;
  physicality: number;
  positioning: number;
  defending: number;
  vision: number;
  shortlistRank: number;
  matchesWatchedCount: number;
  position: number;
  status: ScoutStatus;
  createdAt: string;
  lastUpdate: string | null;
}

export interface CreateCandidateRequest {
  fullName: string;
  age: number;
  currentTeamName?: string;
  injuryRisk: number;
  performanceLevel: number;
  scoutRating: number;
  dateOfBirth: string;
  height: number;
  weight: number;
  preferredFoot?: string;
  nationality?: string;
  contractEnd?: string;
  marketValue: number;
  agent?: string;
  pace: number;
  shooting: number;
  dribbling: number;
  passing: number;
  physicality: number;
  positioning: number;
  defending: number;
  vision: number;
  shortlistRank: number;
  matchesWatchedCount: number;
  position: number;
}

export type UpdateCandidateRequest = Partial<CreateCandidateRequest>;

export interface CandidateQueryParams {
  CandidateId?: string;
  CurrentTeamName?: string;
  MinAge?: number;
  MaxAge?: number;
  SearchTerm?: string;
  Position?: number;
  Status?: ScoutStatus;
  DateFrom?: string;
  DateTo?: string;
  PageNumber?: number;
  PageSize?: number;
  SortColumn?: string;
  SortDirection?: string;
}

export interface UpdateCandidateStatusRequest {
  status: ScoutStatus;
  add: boolean;
}

export interface CandidateMatch {
  id: string;
  candidateId: string;
  matchDate: string;
  matchName: string;
  goals: number;
  assists: number;
  rating: number;
  scoutNotes: string | null;
}

export interface CreateCandidateMatchRequest {
  matchDate: string;
  matchName: string;
  goals: number;
  assists: number;
  rating: number;
  scoutNotes?: string;
}

export interface CandidateSeasonStatistics {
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
}

export interface CreateCandidateSeasonStatisticsRequest {
  season: string;
  league: string;
  goals: number;
  assists: number;
  matches: number;
  passAccuracy: number;
  shotsPer90: number;
  xgPer90: number;
}

export interface CandidateNote {
  id: string;
  candidateId: string;
  text: string;
  createdAt: string;
}

export interface CandidateOverview {
  totalCandidates: number;
  averageRating: number;
  topPosition: number;
  totalMatchesWatched: number;
  shortlistedCount: number;
  statusBreakdown: Record<string, number>;
}

export const ScoutStatusLabel: Record<number, string> = {
  0: "New",
  1: "Watched",
  2: "Shortlisted",
  4: "Contacted",
  8: "In Talks",
  16: "Signed",
};
