import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSessionMovement } from "../../fitnessAPI/fitness";
import type { UpdateSessionMovementRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useUpdateSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSessionMovementRequest }) =>
      updateSessionMovement(id, data),
    onSuccess: () => {
      toast.success("Session movement updated successfully");
      queryClient.invalidateQueries({ queryKey: ["session-movements"] });
    },
    onError: () => {
      toast.error("Failed to update session movement");
    },
  });
}
