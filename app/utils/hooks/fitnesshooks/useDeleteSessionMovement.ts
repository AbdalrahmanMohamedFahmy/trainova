import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSessionMovement } from "../../fitnessAPI/fitness";
import toast from "react-hot-toast";

export default function useDeleteSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSessionMovement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session-movements"] });
      toast.success("Session movement deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete session movement");
    },
  });
}
