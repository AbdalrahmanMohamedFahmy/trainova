import type { PlanState } from "./enums";

export interface CreateTrainingSessionRequest {
  sessionName?: string | null;
  policyId?: string | null;
  place?: string | null;
  willHappenAt?: string | null;
  planState: PlanState;
  planId?: string | null;
  userIds?: string[] | null;
}

export interface UpdateTrainingSessionRequest {
  sessionName?: string | null;
  place?: string | null;
  planState: PlanState;
  willHappenAt?: string | null;
  state: PlanState;
}

export interface TrainingSession {
  id: string;
  sessionName: string;
  place: string | null;
  willHappenAt: string | null;
  planState: PlanState;
  planId: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface TrainingSessionQueryParams {
  from?: string;
  to?: string;
  playerId?: string;
  includeCreateror?: boolean;
}

export interface SessionSummary {
  exerciseCount: number;
  totalVolume: number;
  highIntensityCount: number;
  averageRestTime: number;
  totalActiveTime: number;
  totalRestTime: number;
  averageIntensity: number;
}

export interface SessionDetailsResponse {
  session: TrainingSession;
  exercises: import("./sessionExercises").FitnessSessionExercise[];
  summary: SessionSummary;
}
