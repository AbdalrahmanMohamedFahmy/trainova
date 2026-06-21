import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExercise } from "../../fitnessAPI/fitness";
import type { CreateExerciseRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useCreateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateExerciseRequest) => createExercise(payload),
    onSuccess: () => {
      toast.success("Exercise created successfully");
      queryClient.invalidateQueries({ queryKey: ["exercises"] });
    },
    onError: () => {
      toast.error("Failed to create exercise");
    },
  });
}
