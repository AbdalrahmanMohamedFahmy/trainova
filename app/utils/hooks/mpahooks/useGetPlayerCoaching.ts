import { useQuery } from "@tanstack/react-query";
import { getPlayerCoaching } from "../../mpaAPI/mpa";
import type { PlayerCoachingResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerCoaching(player_id: number) {
  return useQuery<PlayerCoachingResponse>({
    queryKey: ["player-coaching", player_id],
    queryFn: () => getPlayerCoaching(player_id),
    enabled: !!player_id,
  });
}
