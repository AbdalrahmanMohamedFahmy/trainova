import { useQuery } from "@tanstack/react-query";
import { getPlayerConsistency } from "../../mpaAPI/mpa";
import type { ConsistencyData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerConsistency(player_id: number) {
  return useQuery<ConsistencyData>({
    queryKey: ["player-consistency", player_id],
    queryFn: () => getPlayerConsistency(player_id),
    enabled: !!player_id,
  });
}
