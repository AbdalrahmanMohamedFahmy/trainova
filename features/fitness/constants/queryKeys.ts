export const FITNESS_QUERY_KEYS = {
  analytics: (params?: Record<string, unknown>) =>
    params ? ["fitness-analytics", params] as const : ["fitness-analytics"] as const,
  exercises: (params?: Record<string, unknown>) =>
    params ? ["exercises", params] as const : ["exercises"] as const,
  exerciseSessions: (exerciseId: string) =>
    ["exercise-sessions", exerciseId] as const,
  trainingSessions: (params?: Record<string, unknown>) =>
    params ? ["training-sessions", params] as const : ["training-sessions"] as const,
  trainingSessionById: (id: string) =>
    ["training-session", id] as const,
  sessionExercises: (sessionId: string) =>
    ["session-exercises", sessionId] as const,
  playerCapacityTests: (playerId: string, params?: Record<string, unknown>) =>
    params ? ["player-capacity-tests", playerId, params] as const : ["player-capacity-tests", playerId] as const,
  capacityOverTime: (playerId: string) =>
    ["capacity-over-time", playerId] as const,
  playerFitnessMetric: (playerId: string) =>
    ["player-fitness-metric", playerId] as const,
  loadVsCapacityTimeline: (playerId: string, params?: Record<string, unknown>) =>
    params ? ["load-vs-capacity", playerId, params] as const : ["load-vs-capacity", playerId] as const,
  latestCapacityTests: (count?: number) =>
    ["latest-capacity-tests", count] as const,
  totalCapacityTests: (count?: number) =>
    ["total-capacity-tests", count] as const,
  dashboardCapacityTrends: (playerId: string) =>
    ["dashboard-capacity-trends", playerId] as const,
  sessionDetails: (sessionId: string) =>
    ["session-details", sessionId] as const,
} as const;
