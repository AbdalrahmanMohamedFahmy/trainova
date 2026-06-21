import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCandidateNote } from "../../scoutingAPI/scouting";
import toast from "react-hot-toast";

export default function useCreateCandidateNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { text: string } }) =>
      createCandidateNote(id, data),
    onSuccess: (_data, vars) => {
      toast.success("Note added successfully");
      queryClient.invalidateQueries({ queryKey: ["candidate-notes", vars.id] });
    },
    onError: () => {
      toast.error("Failed to add note");
    },
  });
}
