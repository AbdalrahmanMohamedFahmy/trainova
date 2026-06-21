import { useQuery } from "@tanstack/react-query";
import { getPlayerCapacityTests } from "../../fitnessAPI/fitness";
import useGetFitnessAnalytics from "./useGetFitnessAnalytics";

export default function useGetLatestCapacityTests() {
  const { data: analytics } = useGetFitnessAnalytics();

  return useQuery({
    queryKey: ["latest-capacity-tests", analytics?.players?.length],
    queryFn: async () => {
      const playerIds = analytics?.players?.map((p) => p.playerId) ?? [];
      if (playerIds.length === 0) return [];
      const results = await Promise.all(playerIds.map((id) => getPlayerCapacityTests(id)));
      const all = results.flat();
      all.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      return all;
    },
    enabled: !!analytics?.players?.length,
  });
}
