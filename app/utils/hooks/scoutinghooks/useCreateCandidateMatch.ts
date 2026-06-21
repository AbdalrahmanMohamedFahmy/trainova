import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCandidateMatch } from "../../scoutingAPI/scouting";
import type { CreateCandidateMatchRequest } from "@/app/types/scoutingTypes";
import toast from "react-hot-toast";

export default function useCreateCandidateMatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, data }: { candidateId: string; data: CreateCandidateMatchRequest }) =>
      createCandidateMatch(candidateId, data),
    onSuccess: (_data, vars) => {
      toast.success("Match added successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-matches", vars.candidateId] });
    },
    onError: () => {
      toast.error("Failed to add match");
    },
  });
}
