import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSessionMovement } from "../../fitnessAPI/fitness";
import type { CreateSessionMovementRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useCreateSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSessionMovementRequest) => createSessionMovement(payload),
    onSuccess: () => {
      toast.success("Session movement created successfully");
      queryClient.invalidateQueries({ queryKey: ["session-movements"] });
    },
    onError: () => {
      toast.error("Failed to create session movement");
    },
  });
}
