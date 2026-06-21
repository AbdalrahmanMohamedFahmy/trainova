import { useQuery } from "@tanstack/react-query";
import { getPlayerHeadToHead } from "../../mpaAPI/mpa";
import type { HeadToHeadComparison } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerHeadToHead(player1: string, player2: string) {
  return useQuery<HeadToHeadComparison[]>({
    queryKey: ["player-head-to-head", player1, player2],
    queryFn: () => getPlayerHeadToHead(player1, player2),
    enabled: !!player1 && !!player2,
  });
}
