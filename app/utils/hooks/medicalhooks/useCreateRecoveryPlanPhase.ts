import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRecoveryPlanPhase } from "../../medicalAPI/medical";
import type { CreateRecoveryPlanPhaseDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useCreateRecoveryPlanPhase() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRecoveryPlanPhaseDto) =>
      createRecoveryPlanPhase(payload),
    onSuccess: () => {
      toast.success("Recovery phase added");
      queryClient.invalidateQueries({ queryKey: ["recovery-plan-phases"] });
    },
    onError: () => {
      toast.error("Failed to add recovery phase");
    },
  });
}
