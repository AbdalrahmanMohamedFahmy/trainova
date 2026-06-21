import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCandidateMatch } from "../../scoutingAPI/scouting";
import toast from "react-hot-toast";

export default function useDeleteCandidateMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, matchId }: { candidateId: string; matchId: string }) =>
      deleteCandidateMatch(candidateId, matchId),
    onSuccess: (_data, vars) => {
      toast.success("Match deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-matches", vars.candidateId] });
    },
    onError: () => {
      toast.error("Failed to delete match");
    },
  });
}
