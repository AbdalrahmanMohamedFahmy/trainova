import { useQuery } from "@tanstack/react-query";
import { getPlayerPrediction } from "../../mpaAPI/mpa";
import type { PlayerPredictionResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerPrediction(player_id: number) {
  return useQuery<PlayerPredictionResponse>({
    queryKey: ["player-prediction", player_id],
    queryFn: () => getPlayerPrediction(player_id),
    enabled: !!player_id,
  });
}
