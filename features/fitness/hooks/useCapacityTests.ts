import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPlayerCapacityTests,
  getCapacityOverTime,
  getPlayerFitnessMetric,
  createPhysicalCapacityTest,
  deletePhysicalCapacityTest,
} from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type { PhysicalCapacityTestQueryParams, CreatePhysicalCapacityTestRequest } from "../types";
import toast from "react-hot-toast";

export function usePlayerCapacityTests(
  playerId: string,
  params?: PhysicalCapacityTestQueryParams
) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.playerCapacityTests(playerId, params as Record<string, unknown> | undefined),
    queryFn: () => getPlayerCapacityTests(playerId, params),
    enabled: !!playerId,
  });
}

export function useCapacityOverTime(playerId: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.capacityOverTime(playerId),
    queryFn: () => getCapacityOverTime(playerId),
    enabled: !!playerId,
  });
}

export function usePlayerFitnessMetric(playerId: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.playerFitnessMetric(playerId),
    queryFn: () => getPlayerFitnessMetric(playerId),
    enabled: !!playerId,
  });
}

export function useCreatePhysicalCapacityTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePhysicalCapacityTestRequest) =>
      createPhysicalCapacityTest(payload),
    onSuccess: () => {
      toast.success("Capacity test recorded");
      queryClient.invalidateQueries({ queryKey: ["player-capacity-tests"] });
    },
    onError: () => {
      toast.error("Failed to record capacity test");
    },
  });
}

export function useDeletePhysicalCapacityTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deletePhysicalCapacityTest(id),
    onSuccess: () => {
      toast.success("Capacity test deleted");
      queryClient.invalidateQueries({ queryKey: ["player-capacity-tests"] });
    },
    onError: () => {
      toast.error("Failed to delete capacity test");
    },
  });
}
