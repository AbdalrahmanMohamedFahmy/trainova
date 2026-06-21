import { useQuery } from "@tanstack/react-query";
import { getPlayerComprehensive } from "../../mpaAPI/mpa";
import type { PlayerComprehensiveResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerComprehensive(player_id: number) {
  return useQuery<PlayerComprehensiveResponse>({
    queryKey: ["player-comprehensive", player_id],
    queryFn: () => getPlayerComprehensive(player_id),
    enabled: !!player_id,
  });
}
