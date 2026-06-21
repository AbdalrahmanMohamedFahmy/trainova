import { useQuery } from "@tanstack/react-query";
import { getMedicalAnalytics } from "../api";
import { PLAYER_QUERY_KEYS } from "../constants";
import type { MedicalAnalyticsParams } from "../types";

export function useMedicalAnalytics(params?: MedicalAnalyticsParams) {
  return useQuery({
    queryKey: PLAYER_QUERY_KEYS.medicalAnalytics(params as Record<string, unknown> | undefined),
    queryFn: () => getMedicalAnalytics(params),
  });
}
