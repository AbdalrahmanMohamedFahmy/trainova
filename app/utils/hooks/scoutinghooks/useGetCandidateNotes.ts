import { useQuery } from "@tanstack/react-query";
import { getCandidateNotes } from "../../scoutingAPI/scouting";

export default function useGetCandidateNotes(id: string) {
  return useQuery({
    queryKey: ["candidate-notes", id],
    queryFn: () => getCandidateNotes(id),
    enabled: !!id,
  });
}
