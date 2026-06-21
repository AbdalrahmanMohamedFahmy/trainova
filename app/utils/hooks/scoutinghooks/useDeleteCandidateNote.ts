import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCandidateNote } from "../../scoutingAPI/scouting";
import toast from "react-hot-toast";

export default function useDeleteCandidateNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, noteId }: { id: string; noteId: string }) =>
      deleteCandidateNote(id, noteId),
    onSuccess: (_data, vars) => {
      toast.success("Note deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-notes", vars.id] });
    },
    onError: () => {
      toast.error("Failed to delete note");
    },
  });
}
