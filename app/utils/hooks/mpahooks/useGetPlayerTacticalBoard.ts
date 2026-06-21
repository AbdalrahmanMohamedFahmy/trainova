import { useQuery } from "@tanstack/react-query";
import { getPlayerTacticalBoard } from "../../mpaAPI/mpa";
import type { TacticalBoardData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerTacticalBoard(match_id: number) {
  return useQuery<TacticalBoardData>({
    queryKey: ["player-tactical-board", match_id],
    queryFn: () => getPlayerTacticalBoard(match_id),
    enabled: !!match_id,
  });
}
