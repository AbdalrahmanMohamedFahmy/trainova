import { useQuery } from "@tanstack/react-query";
import { getPlayerForecast } from "../../mpaAPI/mpa";
import type { ForecastData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerForecast(player_id: number) {
  return useQuery<ForecastData>({
    queryKey: ["player-forecast", player_id],
    queryFn: () => getPlayerForecast(player_id),
    enabled: !!player_id,
  });
}
