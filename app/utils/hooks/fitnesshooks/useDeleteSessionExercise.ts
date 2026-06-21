import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSessionExercise } from "../../fitnessAPI/fitness";
import toast from "react-hot-toast";

export default function useDeleteSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSessionExercise(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session-exercises"] });
      toast.success("Session exercise removed successfully");
    },
    onError: () => {
      toast.error("Failed to remove session exercise");
    },
  });
}
