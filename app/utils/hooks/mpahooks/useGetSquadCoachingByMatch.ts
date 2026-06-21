import { useQuery } from "@tanstack/react-query";
import { getSquadCoachingByMatch } from "../../mpaAPI/mpa";
import type { SquadCoachingResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetSquadCoachingByMatch(match_id: number) {
  return useQuery<SquadCoachingResponse>({
    queryKey: ["squad-coaching-by-match", match_id],
    queryFn: () => getSquadCoachingByMatch(match_id),
    enabled: !!match_id,
  });
}
