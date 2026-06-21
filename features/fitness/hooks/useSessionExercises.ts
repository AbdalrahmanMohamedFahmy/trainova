import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getSessionExercises,
  getExerciseSessions,
  createSessionExercise,
  updateSessionExercise,
  deleteSessionExercise,
  getTrainingSessionById,
} from "../api";
import { FITNESS_QUERY_KEYS } from "../constants";
import type {
  FitnessSessionExercise,
  CreateFitnessSessionExerciseRequest,
  UpdateFitnessSessionExerciseRequest,
  SessionDetailsResponse,
  SessionSummary,
  TrainingSession,
} from "../types";
import toast from "react-hot-toast";
import { useMemo } from "react";

export function useSessionExercises(sessionId: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.sessionExercises(sessionId),
    queryFn: () => getSessionExercises(sessionId),
    enabled: !!sessionId,
  });
}

export function useExerciseSessions(exerciseId: string) {
  return useQuery({
    queryKey: FITNESS_QUERY_KEYS.exerciseSessions(exerciseId),
    queryFn: () => getExerciseSessions(exerciseId),
    enabled: !!exerciseId,
  });
}

export function useCreateSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateFitnessSessionExerciseRequest) => createSessionExercise(payload),
    onSuccess: (_, payload) => {
      toast.success("Exercise added to session");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.sessionExercises(payload.sessionId) });
    },
    onError: () => {
      toast.error("Failed to add exercise to session");
    },
  });
}

export function useUpdateSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data, sessionId }: { id: string; data: UpdateFitnessSessionExerciseRequest; sessionId: string }) =>
      updateSessionExercise(id, data),
    onSuccess: (_, { sessionId }) => {
      toast.success("Session exercise updated");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.sessionExercises(sessionId) });
    },
    onError: () => {
      toast.error("Failed to update session exercise");
    },
  });
}

export function useDeleteSessionExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, sessionId }: { id: string; sessionId: string }) =>
      deleteSessionExercise(id),
    onSuccess: (_, { sessionId }) => {
      toast.success("Session exercise removed");
      queryClient.invalidateQueries({ queryKey: FITNESS_QUERY_KEYS.sessionExercises(sessionId) });
    },
    onError: () => {
      toast.error("Failed to remove session exercise");
    },
  });
}

function computeSessionSummary(exercises: FitnessSessionExercise[]): SessionSummary {
  const intensityMap: Record<string, number> = { Low: 1, Med: 2, High: 3, Max: 4 };

  const totalVolume = exercises.reduce((sum, se) => {
    const sets = se.sets ?? 0;
    const reps = parseInt(se.repsOrDuration ?? "0") || 0;
    const rounds = se.rounds ?? 1;
    return sum + sets * reps * rounds;
  }, 0);

  const highIntensityCount = exercises.filter(
    (se) => se.intensity === "High" || se.intensity === "Max"
  ).length;

  const totalRest = exercises.reduce((sum, se) => sum + (se.restTimeSec ?? 0), 0);
  const totalActive = exercises.reduce((sum, se) => sum + (se.activeTimeSec ?? 0), 0);
  const avgRest = exercises.length > 0 ? totalRest / exercises.length : 0;

  const avgIntensitySum = exercises.reduce((s, se) => s + (intensityMap[se.intensity] ?? 0), 0);
  const avgIntensity = exercises.length > 0 ? avgIntensitySum / exercises.length : 0;

  return {
    exerciseCount: exercises.length,
    totalVolume,
    highIntensityCount,
    averageRestTime: avgRest,
    totalActiveTime: totalActive,
    totalRestTime: totalRest,
    averageIntensity: avgIntensity,
  };
}

export function useSessionDetails(sessionId: string) {
  const {
    data: session,
    isLoading: sessionLoading,
    isError: sessionError,
  } = useQuery({
    queryKey: FITNESS_QUERY_KEYS.trainingSessionById(sessionId),
    queryFn: () => getTrainingSessionById(sessionId),
    enabled: !!sessionId,
  });

  const {
    data: exercises,
    isLoading: exercisesLoading,
    isError: exercisesError,
  } = useQuery({
    queryKey: FITNESS_QUERY_KEYS.sessionExercises(sessionId),
    queryFn: () => getSessionExercises(sessionId),
    enabled: !!sessionId,
  });

  const summary = useMemo(() => {
    if (!exercises) return null;
    return computeSessionSummary(exercises);
  }, [exercises]);

  const data: SessionDetailsResponse | null = useMemo(() => {
    if (!session) return null;
    return {
      session,
      exercises: exercises ?? [],
      summary: summary ?? {
        exerciseCount: 0,
        totalVolume: 0,
        highIntensityCount: 0,
        averageRestTime: 0,
        totalActiveTime: 0,
        totalRestTime: 0,
        averageIntensity: 0,
      },
    };
  }, [session, exercises, summary]);

  return {
    data,
    isLoading: sessionLoading || exercisesLoading,
    isError: sessionError || exercisesError,
  };
}