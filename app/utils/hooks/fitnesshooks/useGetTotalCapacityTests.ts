import { useQuery } from "@tanstack/react-query";
import { getPlayerCapacityTests } from "../../fitnessAPI/fitness";
import useGetFitnessAnalytics from "./useGetFitnessAnalytics";

export default function useGetTotalCapacityTests() {
  const { data: analytics } = useGetFitnessAnalytics();

  return useQuery({
    queryKey: ["total-capacity-tests", analytics?.players?.length],
    queryFn: async () => {
      const playerIds = analytics?.players?.map((p) => p.playerId) ?? [];
      if (playerIds.length === 0) return 0;
      const results = await Promise.all(playerIds.map((id) => getPlayerCapacityTests(id)));
      return results.reduce((sum, tests) => sum + tests.length, 0);
    },
    enabled: !!analytics?.players?.length,
  });
}
