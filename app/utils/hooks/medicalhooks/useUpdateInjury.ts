import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateInjury } from "../../medicalAPI/medical";
import type { UpsertInjuryDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useUpdateInjury() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpsertInjuryDto }) =>
      updateInjury(id, data),
    onSuccess: () => {
      toast.success("Injury updated successfully");
      queryClient.invalidateQueries({ queryKey: ["injuries"] });
    },
    onError: () => {
      toast.error("Failed to update injury");
    },
  });
}
