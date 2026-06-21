import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlayerProfile } from "../../profileAPI/profile";
import type { CreatePlayerProfileRequest } from "@/app/types/authTypes";
import toast from "react-hot-toast";

export default function useCreatePlayerProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePlayerProfileRequest) =>
      createPlayerProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profiles"] });
      toast.success("Player created successfully");
    },
    onError: () => {
      toast.error("Failed to create player");
    },
  });
}
