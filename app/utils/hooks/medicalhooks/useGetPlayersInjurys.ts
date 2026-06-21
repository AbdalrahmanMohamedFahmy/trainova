import { getPlayerInjuries } from "../../medicalAPI/medical";
import { useQuery } from "@tanstack/react-query";
import type { PlayerInjuryQueryParams } from "@/app/types/medicalTypes";

/** Returns player injuries with optional filters (used on Injury Records) */
export default function useGetPlayersInjurys(
  params?: PlayerInjuryQueryParams
) {
  return useQuery({
    queryKey: ["player-injuries-filtered", params],
    queryFn: () => getPlayerInjuries(params),
  });
}
