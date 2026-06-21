import type { ExerciseIntensity } from "./enums";

export interface CreateFitnessSessionExerciseRequest {
  sessionId: string;
  exerciseId: string;
  intensity: ExerciseIntensity;
  sets?: number | null;
  repsOrDuration?: string | null;
  rounds?: number | null;
  activeTimeSec?: number | null;
  restTimeSec?: number | null;
  loadDetails?: string | null;
}

export interface UpdateFitnessSessionExerciseRequest {
  intensity: ExerciseIntensity;
  sets?: number | null;
  repsOrDuration?: string | null;
  rounds?: number | null;
  activeTimeSec?: number | null;
  restTimeSec?: number | null;
  loadDetails?: string | null;
}

export interface FitnessSessionExercise {
  id: string;
  sessionId: string;
  exerciseId: string;
  exerciseName: string | null;
  intensity: ExerciseIntensity;
  sets: number | null;
  repsOrDuration: string | null;
  rounds: number | null;
  activeTimeSec: number | null;
  restTimeSec: number | null;
  loadDetails: string | null;
  order: number;
  createdAt: string;
}
