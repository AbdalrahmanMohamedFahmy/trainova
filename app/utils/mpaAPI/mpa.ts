import { axiosInstance } from "../axiosInstances/axiosInstanceMPA";
import type {
  MatchAnalysisResponse,
  PlayerAnalysisResponse,
  MatchDetailsResponse,
  SeasonTrendsResponse,
} from "@/app/types/mpaTypes";

export const getSeasons = async () => {
  const res = await axiosInstance.get("/player/season/list");
  return res.data.data;
};
import type {
  PlayerDashboardData,
  PlayerPerformanceData,
  PlayerFitnessData,
  PlayerMedicalData,
  PlayerScheduleData,
  PlayerTimelineData,
} from "@/app/types/playerTypes";
import type {
  SquadCoachingResponse,
  PlayerCoachingResponse,
  PlayerComprehensiveResponse,
  ForecastData,
  ConsistencyData,
  MomentumData,
  InjuryRiskData,
  SimilarPlayer,
  AnomalyData,
  PlayerPredictionResponse,
  SquadPredictionResponse,
  HeadToHeadComparison,
  TacticalBoardData,
  PositionBenchmark,
  PlayerFilterParams,
  MatchFilterParams,
} from "@/app/types/assistantCoachingTypes";

// ============================================================
// MATCH ANALYSIS  —  /api/v1/match
// ============================================================

export const getSquadScores = async (match_id: number, season?: number): Promise<MatchAnalysisResponse> => {
  const res = await axiosInstance.get("player/squad-scores", {
    params: { match_id, ...(season ? { season_id: season } : {}) },
  });
  return res.data;
};

export const getMatchLog = async (match_id: number, season?: number): Promise<MatchDetailsResponse> => {
  const res = await axiosInstance.get("player/match-log", {
    params: { match_id, ...(season ? { season_id: season } : {}) },
  });
  return res.data;
};

export const getSeasonTrends = async (season?: number): Promise<SeasonTrendsResponse> => {
  const res = await axiosInstance.get("player/season-trends", {
    params: season ? { season_id: season } : {},
  });
  return res.data;
};

export const getPlayer = async (player_name: string, season?: number): Promise<PlayerAnalysisResponse> => {
  const res = await axiosInstance.get(`player/dashboard-data/${encodeURIComponent(player_name)}`, {
    params: season ? { season_id: season } : {},
  });
  return res.data;
};

// ============================================================
// COACHING  —  /api/v1/coaching
// ============================================================

export const getSquadCoaching = async (match_id: number): Promise<SquadCoachingResponse> => {
  const res = await axiosInstance.get("coaching/squad", {
    params: { match_id },
  });
  return res.data;
};

export const getSquadCoachingByMatch = async (match_id: number): Promise<SquadCoachingResponse> => {
  const res = await axiosInstance.get(`coaching/squad/${match_id}`);
  return res.data;
};

export const getPlayerCoaching = async (player_id: number): Promise<PlayerCoachingResponse> => {
  const res = await axiosInstance.get(`coaching/player/${player_id}`);
  return res.data;
};

export const getPlayerComprehensive = async (player_id: number): Promise<PlayerComprehensiveResponse> => {
  const res = await axiosInstance.get(`coaching/player/${player_id}/comprehensive`);
  return res.data;
};

// ============================================================
// PREDICTION  —  /api/v1/predict
// ============================================================

export const getPlayerPrediction = async (player_id: number): Promise<PlayerPredictionResponse> => {
  const res = await axiosInstance.get(`predict/player/${player_id}`);
  return res.data;
};

export const getSquadPrediction = async (season?: number): Promise<SquadPredictionResponse> => {
  const res = await axiosInstance.get("predict/squad", {
    params: season ? { season_id: season } : {},
  });
  return res.data;
};

// ============================================================
// PLAYER ANALYTICS  —  /api/v1/player
// ============================================================

export const getPlayerHistory = async (player_name: string): Promise<PlayerAnalysisResponse> => {
  const res = await axiosInstance.get("player/history", {
    params: { player_name },
  });
  return res.data;
};

export const getPlayerScore = async (player_name: string): Promise<{ overall_score: number; dimension_scores: Record<string, number> }> => {
  const res = await axiosInstance.get("player/score", {
    params: { player_name },
  });
  return res.data;
};

export const getPlayerStats = async (player_name: string): Promise<Record<string, number | string>> => {
  const res = await axiosInstance.get("player/stats", {
    params: { player_name },
  });
  return res.data;
};

export const getPlayerForecast = async (player_id: number): Promise<ForecastData> => {
  const res = await axiosInstance.get(`player/forecast`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerConsistency = async (player_id: number): Promise<ConsistencyData> => {
  const res = await axiosInstance.get(`player/consistency`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerMomentum = async (player_id: number): Promise<MomentumData> => {
  const res = await axiosInstance.get(`player/momentum`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerAnomalies = async (player_id: number): Promise<AnomalyData> => {
  const res = await axiosInstance.get(`player/anomalies`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerInjuryRisk = async (player_id: number): Promise<InjuryRiskData> => {
  const res = await axiosInstance.get(`player/injury-risk`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerSimilar = async (player_id: number): Promise<SimilarPlayer[]> => {
  const res = await axiosInstance.get(`player/similar`, {
    params: { player_id },
  });
  return res.data;
};

export const getPlayerHeadToHead = async (
  player1: string,
  player2: string
): Promise<HeadToHeadComparison[]> => {
  const res = await axiosInstance.get("player/head-to-head", {
    params: { player1, player2 },
  });
  return res.data;
};

export const getPlayerTacticalBoard = async (match_id: number, season?: number): Promise<TacticalBoardData> => {
  const res = await axiosInstance.get("player/tactical-board", {
    params: { match_id, ...(season ? { season_id: season } : {}) },
  });
  return res.data;
};

export const getPlayerMatchLog = async (
  player_name: string,
  params?: MatchFilterParams
): Promise<MatchDetailsResponse> => {
  const res = await axiosInstance.get("player/match-log", {
    params: { player_name, ...params },
  });
  return res.data;
};

export const getPlayerSeasonTrends = async (): Promise<SeasonTrendsResponse> => {
  const res = await axiosInstance.get("player/season-trends");
  return res.data;
};

export const getPlayersList = async (params?: PlayerFilterParams): Promise<{ players: { player_name: string; player_id: number; position: string; team: string }[] }> => {
  const res = await axiosInstance.get("player/list", { params });
  return res.data;
};

export const getPlayerDashboardData = async (player_name: string): Promise<PlayerAnalysisResponse> => {
  const res = await axiosInstance.get(`player/dashboard-data/${encodeURIComponent(player_name)}`);
  return res.data;
};

// ============================================================
// BENCHMARK  —  /api/v1/benchmark
// ============================================================

export const getPositionBenchmark = async (): Promise<PositionBenchmark[]> => {
  const res = await axiosInstance.get("benchmark/position-benchmark");
  return res.data;
};

// ============================================================
// PLAYER MODULE (Self-Service) —  /api/v1/player/me
// TODO: Backend endpoints not yet created — stubs for future use
// ============================================================

/** @todo Create GET /api/v1/player/me/dashboard */
export const getPlayerDashboard = async (): Promise<PlayerDashboardData> => {
  const res = await axiosInstance.get("player/me/dashboard");
  return res.data;
};

/** @todo Create GET /api/v1/player/me/performance */
export const getPlayerPerformance = async (): Promise<PlayerPerformanceData> => {
  const res = await axiosInstance.get("player/me/performance");
  return res.data;
};

/** @todo Create GET /api/v1/player/me/fitness */
export const getPlayerFitness = async (): Promise<PlayerFitnessData> => {
  const res = await axiosInstance.get("player/me/fitness");
  return res.data;
};

/** @todo Create GET /api/v1/player/me/medical */
export const getPlayerMedical = async (): Promise<PlayerMedicalData> => {
  const res = await axiosInstance.get("player/me/medical");
  return res.data;
};

/** @todo Create GET /api/v1/player/me/schedule */
export const getPlayerSchedule = async (): Promise<PlayerScheduleData> => {
  const res = await axiosInstance.get("player/me/schedule");
  return res.data;
};

/** @todo Create GET /api/v1/player/me/timeline */
export const getPlayerTimeline = async (): Promise<PlayerTimelineData> => {
  const res = await axiosInstance.get("player/me/timeline");
  return res.data;
};
