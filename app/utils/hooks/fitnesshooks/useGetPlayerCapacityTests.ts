import { useQuery } from "@tanstack/react-query";
import { getPlayerCapacityTests } from "../../fitnessAPI/fitness";

export default function useGetPlayerCapacityTests(playerId: string) {
  return useQuery({
    queryKey: ["player-capacity-tests", playerId],
    queryFn: () => getPlayerCapacityTests(playerId),
    enabled: !!playerId,
  });
}
