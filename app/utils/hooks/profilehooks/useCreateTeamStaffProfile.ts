import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTeamStaffProfile } from "../../profileAPI/profile";
import type { CreateTeamStaffProfileRequest } from "@/app/types/authTypes";
import toast from "react-hot-toast";

export default function useCreateTeamStaffProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTeamStaffProfileRequest) =>
      createTeamStaffProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profiles"] });
      toast.success("Team member created successfully");
    },
    onError: () => {
      toast.error("Failed to create team member");
    },
  });
}
