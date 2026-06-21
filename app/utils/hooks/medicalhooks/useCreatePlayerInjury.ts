import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlayerInjury } from "../../medicalAPI/medical";
import type { CreatePlayerInjuryDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useCreatePlayerInjury() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePlayerInjuryDto) => createPlayerInjury(payload),
    onSuccess: () => {
      toast.success("Player injury recorded successfully");
      queryClient.invalidateQueries({ queryKey: ["player-injuries"] });
    },
    onError: () => {
      toast.error("Failed to record player injury");
    },
  });
}
