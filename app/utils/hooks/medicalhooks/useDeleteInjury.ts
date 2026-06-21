import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteInjury } from "../../medicalAPI/medical";
import toast from "react-hot-toast";

export default function useDeleteInjury() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteInjury(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["injuries"] });
      toast.success("Injury deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete injury");
    },
  });
}
