import { useQuery } from "@tanstack/react-query";
import { getCapacityOverTime } from "../../fitnessAPI/fitness";

export default function useDashboardCapacityTrends(playerId: string) {
  return useQuery({
    queryKey: ["dashboard-capacity-trends", playerId],
    queryFn: () => getCapacityOverTime({ PlayerId: playerId || undefined }),
    enabled: !!playerId,
  });
}
