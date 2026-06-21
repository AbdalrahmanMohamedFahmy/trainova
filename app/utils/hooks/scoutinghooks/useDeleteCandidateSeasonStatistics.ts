import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCandidateSeasonStatistics } from "../../scoutingAPI/scouting";
import toast from "react-hot-toast";

export default function useDeleteCandidateSeasonStatistics() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, seasonId }: { candidateId: string; seasonId: string }) =>
      deleteCandidateSeasonStatistics(candidateId, seasonId),
    onSuccess: (_data, vars) => {
      toast.success("Season statistics deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-season-stats", vars.candidateId] });
    },
    onError: () => {
      toast.error("Failed to delete season statistics");
    },
  });
}
