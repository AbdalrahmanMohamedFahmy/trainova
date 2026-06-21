// ============================================================
// Assistant Coach — Type Definitions
// Matches the Match Performance Analysis API (v1)
// ============================================================

// ============================================================
// COACHING ENDPOINTS
// ============================================================

export interface CoachingPriority {
  category: CoachingPriorityCategory;
  insight: string;
  priority: "high" | "medium" | "low";
  metric?: string;
  current_value?: number;
  target_value?: number;
  suggestion?: string;
}

export type CoachingPriorityCategory =
  | "strength"
  | "weakness"
  | "physical"
  | "morale"
  | "defensive"
  | "offensive"
  | "tactical";

export interface SquadCoachingResponse {
  match_id: number;
  squad_avg_score: number;
  priorities: CoachingPriority[];
  top_performer: string;
  most_improved: string;
  declining_player: string;
  formation?: string;
}

export interface PlayerCoachingResponse {
  player_id: number;
  player_name: string;
  position: string;
  overall_score: number;
  priorities: CoachingPriority[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface PlayerComprehensiveResponse {
  player_id: number;
  player_name: string;
  position: string;
  team: string;
  season: string;
  overall_score: number;
  dimension_scores: PlayerDimensionScores;
  behavioral_score: number;
  radar: RadarData;
  coaching: PlayerCoachingResponse;
  forecast: ForecastData;
  consistency: ConsistencyData;
  momentum: MomentumData;
  injury_risk: InjuryRiskData;
  similar_players: SimilarPlayer[];
  match_history: MatchHistoryEntry[];
  head_to_head: HeadToHeadComparison[];
  tactical_board: TacticalBoardData;
  percentiles: PercentileData;
}

export interface PlayerDimensionScores {
  passing: number;
  shooting: number;
  positioning: number;
  pressing: number;
  movement: number;
  physical: number;
  defensive: number;
}

export interface RadarData {
  labels: string[];
  values: number[];
}

// ============================================================
// PREDICTION ENDPOINTS
// ============================================================

export interface ForecastData {
  current_avg: number;
  predicted_next: number;
  confidence_interval: [number, number];
  trend_direction: "up" | "down" | "stable";
  r_squared: number;
  p_value: number;
  forecast_values: number[];
}

export interface PlayerPredictionResponse {
  player_id: number;
  player_name: string;
  predicted_score: number;
  confidence_lower: number;
  confidence_upper: number;
  probability_improving: number;
  risk_of_decline: number;
}

export interface SquadPredictionResponse {
  match_id: number;
  predicted_squad_avg: number;
  confidence_interval: [number, number];
  projections: PlayerProjection[];
  fatigue_concerns: string[];
  improving_count: number;
  declining_count: number;
  stable_count: number;
  summary: string;
}

export interface PlayerProjection {
  player_name: string;
  predicted_score: number;
  trend: "improving" | "declining" | "stable";
  fatigue_concern: boolean;
}

// ============================================================
// ANALYTICS ENDPOINTS
// ============================================================

export interface ConsistencyData {
  score: number;
  mean_absolute_deviation: number;
  coefficient_variation: number;
  autocorrelation: number;
  label: "Very Consistent" | "Consistent" | "Variable" | "Very Variable";
}

export interface MomentumData {
  score: number;
  direction: "up" | "down" | "neutral";
  strength: "strong" | "moderate" | "weak";
  short_term_trend: number;
  long_term_trend: number;
  momentum_values: number[];
}

export interface InjuryRiskData {
  score: number;
  risk_level: "low" | "moderate" | "high" | "critical";
  acute_chronic_workload_ratio: number;
  total_actions: number;
  fatigue_index: number;
  recommendation: string;
}

export interface SimilarPlayer {
  player_name: string;
  similarity_score: number;
  overall_score: number;
  position: string;
  strengths: string[];
}

export interface AnomalyData {
  player_name: string;
  anomalies: AnomalyPoint[];
  total_anomalies: number;
  anomaly_rate: number;
}

export interface AnomalyPoint {
  match_date: string;
  match_week: number;
  score: number;
  expected_score: number;
  deviation: number;
  severity: "low" | "moderate" | "high";
  context?: string;
}

// ============================================================
// TACTICAL ENDPOINTS
// ============================================================

export interface TacticalBoardData {
  formation: string;
  players: TacticalPlayerPosition[];
  pass_network: PassEdge[];
  heatmap_grid: number[][];
  svg_coordinates: SVGCoordinate[];
}

export interface TacticalPlayerPosition {
  player_name: string;
  position_label: string;
  x: number;
  y: number;
  shirt_number: number;
}

export interface PassEdge {
  source: string;
  target: string;
  count: number;
  success_rate: number;
}

export interface SVGCoordinate {
  player_name: string;
  cx: number;
  cy: number;
}

// ============================================================
// MATCH HISTORY & HEAD-TO-HEAD
// ============================================================

export interface MatchHistoryEntry {
  match_id: number;
  match_week: number;
  date: string;
  opponent: string;
  result: "W" | "D" | "L";
  home_team: string;
  away_team: string;
  home_score: number;
  away_score: number;
  overall_score: number;
  minutes_played: number;
  vaep: number;
}

export interface HeadToHeadComparison {
  category: string;
  player1_value: number | string;
  player2_value: number | string;
  winner: "player1" | "player2" | "tie";
}

// ============================================================
// PERCENTILES & RANKINGS
// ============================================================

export interface PercentileData {
  in_team: number;
  in_league: number;
  in_position: number;
}

// ============================================================
// BENCHMARK
// ============================================================

export interface PositionBenchmark {
  position: string;
  overall_weight: number;
  dimension_weights: Record<string, number>;
  squad_avg: number;
  league_avg: number;
}

// ============================================================
// FILTER TYPES
// ============================================================

export interface PlayerFilterParams {
  season?: string;
  position?: string;
  team?: string;
  min_score?: number;
  max_score?: number;
  trend?: "improving" | "declining" | "stable";
  page?: number;
  limit?: number;
}

export interface MatchFilterParams {
  season?: string;
  team?: string;
  match_week_from?: number;
  match_week_to?: number;
  result?: "W" | "D" | "L";
}

// ============================================================
// UI HELPERS
// ============================================================

export type LoadingState = "idle" | "loading" | "success" | "error";

export interface AsyncData<T> {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

export interface CoachingCardData {
  title: string;
  value: string | number;
  description: string;
  trend?: "up" | "down" | "neutral";
  icon?: string;
  severity?: "success" | "warning" | "danger" | "info";
}

export interface DashboardSummary {
  squad_avg_score: number;
  total_players: number;
  matches_played: number;
  top_performer: string;
  top_score: number;
  most_improved: string;
  improvement_delta: number;
  declining_count: number;
  injury_alerts: number;
  fatigue_concerns: number;
}

export interface InsightItem {
  type: "positive" | "negative" | "neutral";
  category: CoachingPriorityCategory;
  message: string;
  metric?: string;
  value?: number;
}
