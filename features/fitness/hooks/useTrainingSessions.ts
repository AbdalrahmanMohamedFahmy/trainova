import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTrainingSessions,
  getTrainingSessionById,
  createTrainingSession,
  updateTrainingSession,
  deleteTrainingSession,
} from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type { TrainingSessionQueryParams, CreateTrainingSessionRequest, UpdateTrainingSessionRequest } from "../types";
import toast from "react-hot-toast";

export function useTrainingSessions(params?: TrainingSessionQueryParams) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.trainingSessions(params as Record<string, unknown> | undefined),
    queryFn: () => getTrainingSessions(params),
  });
}

export function useTrainingSessionById(id: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.trainingSessionById(id),
    queryFn: () => getTrainingSessionById(id),
    enabled: !!id,
  });
}

export function useCreateTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTrainingSessionRequest) => createTrainingSession(payload),
    onSuccess: () => {
      toast.success("Training session created");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.trainingSessions() });
    },
    onError: () => {
      toast.error("Failed to create training session");
    },
  });
}

export function useUpdateTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrainingSessionRequest }) =>
      updateTrainingSession(id, data),
    onSuccess: (_data, { id }) => {
      toast.success("Training session updated");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.trainingSessions() });
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.trainingSessionById(id) });
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.sessionDetails(id) });
    },
    onError: () => {
      toast.error("Failed to update training session");
    },
  });
}

export function useDeleteTrainingSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTrainingSession(id),
    onSuccess: () => {
      toast.success("Training session deleted");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.trainingSessions() });
    },
    onError: () => {
      toast.error("Failed to delete training session");
    },
  });
}
