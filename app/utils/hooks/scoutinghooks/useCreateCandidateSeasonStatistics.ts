import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCandidateSeasonStatistics } from "../../scoutingAPI/scouting";
import type { CreateCandidateSeasonStatisticsRequest } from "@/app/types/scoutingTypes";
import toast from "react-hot-toast";

export default function useCreateCandidateSeasonStatistics() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, data }: { candidateId: string; data: CreateCandidateSeasonStatisticsRequest }) =>
      createCandidateSeasonStatistics(candidateId, data),
    onSuccess: (_data, vars) => {
      toast.success("Season statistics added successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-season-stats", vars.candidateId] });
    },
    onError: () => {
      toast.error("Failed to add season statistics");
    },
  });
}
