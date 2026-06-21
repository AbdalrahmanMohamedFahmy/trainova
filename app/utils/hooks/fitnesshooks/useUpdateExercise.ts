import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateExercise } from "../../fitnessAPI/fitness";
import type { UpdateExerciseRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useUpdateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExerciseRequest }) =>
      updateExercise(id, data),
    onSuccess: () => {
      toast.success("Exercise updated successfully");
      queryClient.invalidateQueries({ queryKey: ["exercises"] });
    },
    onError: () => {
      toast.error("Failed to update exercise");
    },
  });
}
