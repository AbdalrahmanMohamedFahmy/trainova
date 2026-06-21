import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteRecoveryPlanPhase } from "../../medicalAPI/medical";
import toast from "react-hot-toast";

export default function useDeleteRecoveryPlanPhase() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteRecoveryPlanPhase(id),
    onSuccess: () => {
      toast.success("Recovery phase deleted");
      queryClient.invalidateQueries({ queryKey: ["recovery-plan-phases"] });
    },
    onError: () => {
      toast.error("Failed to delete recovery phase");
    },
  });
}
