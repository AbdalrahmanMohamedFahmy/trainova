import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTrainingSession } from "../../fitnessAPI/fitness";
import type { UpdateTrainingSessionRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useUpdateTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrainingSessionRequest }) =>
      updateTrainingSession(id, data),
    onSuccess: () => {
      toast.success("Training session updated successfully");
      queryClient.invalidateQueries({ queryKey: ["training-sessions"] });
    },
    onError: () => {
      toast.error("Failed to update training session");
    },
  });
}
