import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTrainingSession } from "../../fitnessAPI/fitness";
import toast from "react-hot-toast";

export default function useDeleteTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTrainingSession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["training-sessions"] });
      toast.success("Training session deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete training session");
    },
  });
}
