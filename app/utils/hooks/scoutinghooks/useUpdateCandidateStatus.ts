import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCandidateStatus } from "../../scoutingAPI/scouting";
import type { UpdateCandidateStatusRequest } from "@/app/types/scoutingTypes";
import toast from "react-hot-toast";

export default function useUpdateCandidateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCandidateStatusRequest }) =>
      updateCandidateStatus(id, data),
    onSuccess: () => {
      toast.success("Status updated successfully");
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });
}
