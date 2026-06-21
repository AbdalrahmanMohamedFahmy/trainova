import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resortPhases } from "../../medicalAPI/medical";
import type { ResortPhasesDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useResortPhases() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      playerInjuryId,
      data,
    }: {
      playerInjuryId: string;
      data: ResortPhasesDto;
    }) => resortPhases(playerInjuryId, data),
    onSuccess: () => {
      toast.success("Phases reordered");
      queryClient.invalidateQueries({ queryKey: ["recovery-plan-phases"] });
    },
    onError: () => {
      toast.error("Failed to reorder phases");
    },
  });
}
