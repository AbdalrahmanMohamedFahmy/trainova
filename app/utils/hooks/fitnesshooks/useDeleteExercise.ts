import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteExercise } from "../../fitnessAPI/fitness";
import toast from "react-hot-toast";

export default function useDeleteExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteExercise(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exercises"] });
      toast.success("Exercise deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete exercise");
    },
  });
}
