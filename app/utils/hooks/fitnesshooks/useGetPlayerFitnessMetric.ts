import { useQuery } from "@tanstack/react-query";
import { getPlayerFitnessMetric } from "../../fitnessAPI/fitness";

export default function useGetPlayerFitnessMetric(playerId: string) {
  return useQuery({
    queryKey: ["player-fitness-metric", playerId],
    queryFn: () => getPlayerFitnessMetric(playerId),
    enabled: !!playerId,
  });
}
