import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateRecoveryPlanPhase } from "../../medicalAPI/medical";
import type { UpdateRecoveryPlanPhaseDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useUpdateRecoveryPlanPhase() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateRecoveryPlanPhaseDto;
    }) => updateRecoveryPlanPhase(id, data),
    onSuccess: () => {
      toast.success("Recovery phase updated");
      queryClient.invalidateQueries({ queryKey: ["recovery-plan-phases"] });
    },
    onError: () => {
      toast.error("Failed to update recovery phase");
    },
  });
}
