import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getExercises,
  createExercise,
  updateExercise,
  deleteExercise,
} from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type { ExerciseQueryParams, CreateExerciseRequest, UpdateExerciseRequest } from "../types";
import toast from "react-hot-toast";

export function useExercises(params?: ExerciseQueryParams) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.exercises(params as Record<string, unknown> | undefined),
    queryFn: () => getExercises(params),
  });
}

export function useCreateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateExerciseRequest) => createExercise(payload),
    onSuccess: () => {
      toast.success("Exercise created");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.exercises() });
    },
    onError: () => {
      toast.error("Failed to create exercise");
    },
  });
}

export function useUpdateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExerciseRequest }) =>
      updateExercise(id, data),
    onSuccess: () => {
      toast.success("Exercise updated");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.exercises() });
    },
    onError: () => {
      toast.error("Failed to update exercise");
    },
  });
}

export function useDeleteExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteExercise(id),
    onSuccess: () => {
      toast.success("Exercise deleted");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.exercises() });
    },
    onError: () => {
      toast.error("Failed to delete exercise");
    },
  });
}
