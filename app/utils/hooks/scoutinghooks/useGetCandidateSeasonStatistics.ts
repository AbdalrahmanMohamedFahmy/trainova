import { useQuery } from "@tanstack/react-query";
import { getCandidateSeasonStatistics } from "../../scoutingAPI/scouting";

export default function useGetCandidateSeasonStatistics(candidateId: string) {
  return useQuery({
    queryKey: ["candidate-season-stats", candidateId],
    queryFn: () => getCandidateSeasonStatistics(candidateId),
    enabled: !!candidateId,
  });
}
