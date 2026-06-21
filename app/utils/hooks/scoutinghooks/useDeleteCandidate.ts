import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCandidate } from "../../scoutingAPI/scouting";
import toast from "react-hot-toast";

export default function useDeleteCandidate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCandidate(id),
    onSuccess: () => {
      toast.success("Candidate deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: () => {
      toast.error("Failed to delete candidate");
    },
  });
}
