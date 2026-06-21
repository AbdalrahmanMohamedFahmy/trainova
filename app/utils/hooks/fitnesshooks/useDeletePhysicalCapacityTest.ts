import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePhysicalCapacityTest } from "../../fitnessAPI/fitness";
import toast from "react-hot-toast";

export default function useDeletePhysicalCapacityTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deletePhysicalCapacityTest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["capacity-tests"] });
      toast.success("Capacity test deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete capacity test");
    },
  });
}
