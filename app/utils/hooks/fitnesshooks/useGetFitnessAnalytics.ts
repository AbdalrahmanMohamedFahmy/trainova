import { useQuery } from "@tanstack/react-query";
import { getFitnessAnalytics } from "../../fitnessAPI/fitness";
import type { FitnessAnalyticsParams } from "@/app/types/fitnessTypes";

export default function useGetFitnessAnalytics(params?: FitnessAnalyticsParams) {
  return useQuery({
    queryKey: ["fitness-analytics", params],
    queryFn: () => getFitnessAnalytics(params),
  });
}
