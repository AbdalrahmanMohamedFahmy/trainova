export const PLAYER_QUERY_KEYS = {
  medicalAnalytics: (params?: Record<string, unknown>) =>
    params ? ["player-medical-analytics", params] as const : ["player-medical-analytics"] as const,
  fitnessAnalytics: (params?: Record<string, unknown>) =>
    params ? ["player-fitness-analytics", params] as const : ["player-fitness-analytics"] as const,
} as const;
