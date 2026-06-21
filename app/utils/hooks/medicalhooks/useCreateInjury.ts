import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createInjury } from "../../medicalAPI/medical";
import type { UpsertInjuryDto } from "@/app/types/medicalTypes";
import toast from "react-hot-toast";

export default function useCreateInjury() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpsertInjuryDto) => createInjury(payload),
    onSuccess: () => {
      toast.success("Injury created successfully");
      queryClient.invalidateQueries({ queryKey: ["injuries"] });
    },
    onError: () => {
      toast.error("Failed to create injury");
    },
  });
}
