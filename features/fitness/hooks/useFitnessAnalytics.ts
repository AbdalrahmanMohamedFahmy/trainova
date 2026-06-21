import { useQuery } from "@tanstack/react-query";
import { getFitnessAnalytics } from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type { FitnessAnalyticsParams } from "../types";

export function useFitnessAnalytics(params?: FitnessAnalyticsParams) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.analytics(params as Record<string, unknown> | undefined),
    queryFn: () => getFitnessAnalytics(params),
  });
}

export function usePlayerFromAnalytics(playerId: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.analytics(),
    queryFn: () => getFitnessAnalytics(),
    select: (data) => data.players.find((p) => p.playerId === playerId) ?? null,
    enabled: !!playerId,
  });
}
