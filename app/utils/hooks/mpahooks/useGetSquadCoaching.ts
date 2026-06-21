import { useQuery } from "@tanstack/react-query";
import { getSquadCoaching } from "../../mpaAPI/mpa";
import type { SquadCoachingResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetSquadCoaching(match_id: number) {
  return useQuery<SquadCoachingResponse>({
    queryKey: ["squad-coaching", match_id],
    queryFn: () => getSquadCoaching(match_id),
    enabled: !!match_id,
  });
}
