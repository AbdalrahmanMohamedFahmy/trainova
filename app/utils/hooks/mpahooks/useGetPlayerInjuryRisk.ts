import { useQuery } from "@tanstack/react-query";
import { getPlayerInjuryRisk } from "../../mpaAPI/mpa";
import type { InjuryRiskData } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayerInjuryRisk(player_id: number) {
  return useQuery<InjuryRiskData>({
    queryKey: ["player-injury-risk", player_id],
    queryFn: () => getPlayerInjuryRisk(player_id),
    enabled: !!player_id,
  });
}
