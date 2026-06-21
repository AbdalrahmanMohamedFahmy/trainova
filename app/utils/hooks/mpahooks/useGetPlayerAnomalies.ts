import { useQuery } from "@tanstack/react-query";
import { getPlayerAnomalies } from "../../mpaAPI/mpa";
import type { AnomalyData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerAnomalies(player_id: number) {
  return useQuery<AnomalyData>({
    queryKey: ["player-anomalies", player_id],
    queryFn: () => getPlayerAnomalies(player_id),
    enabled: !!player_id,
  });
}
