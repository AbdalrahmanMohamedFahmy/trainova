import { useQuery } from "@tanstack/react-query";
import { getFitnessAnalytics } from "../api";
import { PLAYER_QUERY_KEYS } from "../constants";
import type { FitnessAnalyticsParams } from "../types";

export function useFitnessAnalytics(params?: FitnessAnalyticsParams) {
  return useQuery({
    queryKey: PLAYER_QUERY_KEYS.fitnessAnalytics(params as Record<string, unknown> | undefined),
    queryFn: () => getFitnessAnalytics(params),
  });
}
