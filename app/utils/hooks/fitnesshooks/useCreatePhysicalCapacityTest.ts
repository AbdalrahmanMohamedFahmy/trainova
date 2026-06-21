import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPhysicalCapacityTest } from "../../fitnessAPI/fitness";
import type { CreatePhysicalCapacityTestRequest } from "@/app/types/fitnessTypes";
import toast from "react-hot-toast";

export default function useCreatePhysicalCapacityTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePhysicalCapacityTestRequest) => createPhysicalCapacityTest(payload),
    onSuccess: () => {
      toast.success("Capacity test created successfully");
      queryClient.invalidateQueries({ queryKey: ["capacity-tests"] });
    },
    onError: () => {
      toast.error("Failed to create capacity test");
    },
  });
}
