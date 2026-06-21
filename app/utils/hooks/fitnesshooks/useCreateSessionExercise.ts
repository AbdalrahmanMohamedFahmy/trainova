import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSessionExercise } from "../../fitnessAPI/fitness";
import type { CreateFitnessSessionExerciseRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useCreateSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateFitnessSessionExerciseRequest) => createSessionExercise(payload),
    onSuccess: () => {
      toast.success("Session exercise added successfully");
      queryClient.invalidateQueries({ queryKey: ["session-exercises"] });
    },
    onError: () => {
      toast.error("Failed to add session exercise");
    },
  });
}
