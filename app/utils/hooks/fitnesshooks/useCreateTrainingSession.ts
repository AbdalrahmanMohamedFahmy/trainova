import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTrainingSession } from "../../fitnessAPI/fitness";
import type { CreateTrainingSessionRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useCreateTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTrainingSessionRequest) => createTrainingSession(payload),
    onSuccess: () => {
      toast.success("Training session created successfully");
      queryClient.invalidateQueries({ queryKey: ["training-sessions"] });
    },
    onError: () => {
      toast.error("Failed to create training session");
    },
  });
}
