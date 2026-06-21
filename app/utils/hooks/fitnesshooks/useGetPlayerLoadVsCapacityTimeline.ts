import { useQuery } from "@tanstack/react-query";
import { getPlayerLoadVsCapacityTimeline } from "../../fitnessAPI/fitness";

export default function useGetPlayerLoadVsCapacityTimeline(playerId: string) {
  return useQuery({
    queryKey: ["player-load-timeline", playerId],
    queryFn: () => getPlayerLoadVsCapacityTimeline(playerId),
    enabled: !!playerId,
  });
}
