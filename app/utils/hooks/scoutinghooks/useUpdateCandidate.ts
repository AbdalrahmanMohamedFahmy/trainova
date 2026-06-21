import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCandidate } from "../../scoutingAPI/scouting";
import type { UpdateCandidateRequest } from "@/app/types/scoutingTypes";
import toast from "react-hot-toast";

export default function useUpdateCandidate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCandidateRequest }) =>
      updateCandidate(id, data),
    onSuccess: () => {
      toast.success("Candidate updated successfully");
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: () => {
      toast.error("Failed to update candidate");
    },
  });
}
