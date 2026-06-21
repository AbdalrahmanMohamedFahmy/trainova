import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCandidate } from "../../scoutingAPI/scouting";
import type { CreateCandidateRequest } from "@/app/types/scoutingTypes";
import toast from "react-hot-toast";

export default function useCreateCandidate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCandidateRequest) => createCandidate(payload),
    onSuccess: () => {
      toast.success("Candidate created successfully");
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: () => {
      toast.error("Failed to create candidate");
    },
  });
}
