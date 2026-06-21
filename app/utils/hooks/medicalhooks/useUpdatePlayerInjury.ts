import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePlayerInjury } from "../../medicalAPI/medical";
import type { UpdatePlayerInjuryDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useUpdatePlayerInjury() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePlayerInjuryDto }) =>
      updatePlayerInjury(id, data),
    onSuccess: () => {
      toast.success("Player injury updated");
      queryClient.invalidateQueries({ queryKey: ["player-injuries"] });
    },
    onError: () => {
      toast.error("Failed to update player injury");
    },
  });
}
