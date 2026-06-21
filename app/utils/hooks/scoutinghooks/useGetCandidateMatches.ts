import { useQuery } from "@tanstack/react-query";
import { getCandidateMatches } from "../../scoutingAPI/scouting";

export default function useGetCandidateMatches(candidateId: string) {
  return useQuery({
    queryKey: ["candidate-matches", candidateId],
    queryFn: () => getCandidateMatches(candidateId),
    enabled: !!candidateId,
  });
}
