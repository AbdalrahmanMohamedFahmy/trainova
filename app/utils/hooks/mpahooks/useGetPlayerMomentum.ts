import { useQuery } from "@tanstack/react-query";
import { getPlayerMomentum } from "../../mpaAPI/mpa";
import type { MomentumData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerMomentum(player_id: number) {
  return useQuery<MomentumData>({
    queryKey: ["player-momentum", player_id],
    queryFn: () => getPlayerMomentum(player_id),
    enabled: !!player_id,
  });
}
