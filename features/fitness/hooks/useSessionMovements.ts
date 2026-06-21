import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPlayerLoadVsCapacityTimeline,
  createSessionMovement,
  updateSessionMovement,
  deleteSessionMovement,
} from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type { CreateSessionMovementRequest, UpdateSessionMovementRequest } from "../types";
import toast from "react-hot-toast";

export function usePlayerLoadVsCapacityTimeline(
  playerId: string,
  params?: { fromDate?: string; toDate?: string }
) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.loadVsCapacityTimeline(playerId, params as Record<string, unknown> | undefined),
    queryFn: () => getPlayerLoadVsCapacityTimeline(playerId, params),
    enabled: !!playerId,
  });
}

export function useCreateSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSessionMovementRequest) =>
      createSessionMovement(payload),
    onSuccess: () => {
      toast.success("Session movement recorded");
      queryClient.invalidateQueries({ queryKey: ["load-vs-capacity"] });
    },
    onError: () => {
      toast.error("Failed to record session movement");
    },
  });
}

export function useUpdateSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSessionMovementRequest }) =>
      updateSessionMovement(id, data),
    onSuccess: () => {
      toast.success("Session movement updated");
      queryClient.invalidateQueries({ queryKey: ["load-vs-capacity"] });
    },
    onError: () => {
      toast.error("Failed to update session movement");
    },
  });
}

export function useDeleteSessionMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSessionMovement(id),
    onSuccess: () => {
      toast.success("Session movement deleted");
      queryClient.invalidateQueries({ queryKey: ["load-vs-capacity"] });
    },
    onError: () => {
      toast.error("Failed to delete session movement");
    },
  });
}
