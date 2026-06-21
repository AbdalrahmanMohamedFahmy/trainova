import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePhysicalCapacityTest } from "../../fitnessAPI/fitness";
import type { UpdatePhysicalCapacityTestRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useUpdatePhysicalCapacityTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePhysicalCapacityTestRequest }) =>
      updatePhysicalCapacityTest(id, data),
    onSuccess: () => {
      toast.success("Capacity test updated successfully");
      queryClient.invalidateQueries({ queryKey: ["capacity-tests"] });
    },
    onError: () => {
      toast.error("Failed to update capacity test");
    },
  });
}
