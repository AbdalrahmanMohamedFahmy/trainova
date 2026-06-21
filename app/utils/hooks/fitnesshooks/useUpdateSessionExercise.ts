import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSessionExercise } from "../../fitnessAPI/fitness";
import type { UpdateFitnessSessionExerciseRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useUpdateSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateFitnessSessionExerciseRequest }) =>
      updateSessionExercise(id, data),
    onSuccess: () => {
      toast.success("Session exercise updated successfully");
      queryClient.invalidateQueries({ queryKey: ["session-exercises"] });
    },
    onError: () => {
      toast.error("Failed to update session exercise");
    },
  });
}
