import { useQuery } from "@tanstack/react-query";
import { getPlayerSimilar } from "../../mpaAPI/mpa";
import type { SimilarPlayer } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerSimilar(player_id: number) {
  return useQuery<SimilarPlayer[]>({
    queryKey: ["player-similar", player_id],
    queryFn: () => getPlayerSimilar(player_id),
    enabled: !!player_id,
  });
}
