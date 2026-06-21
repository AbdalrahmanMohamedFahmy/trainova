import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  FitnessSessionExercise,
  CreateFitnessSessionExerciseRequest,
  UpdateFitnessSessionExerciseRequest,
} from "../types";

export const getSessionExercises = async (
  sessionId: string
): Promise<FitnessSessionExercise[]> => {
  const res = await axiosInstance.get<ApiResponse<FitnessSessionExercise[]>>(
    `/FitnessSessionExercises/session/${sessionId}`
  );
  return res.data.data;
};

export const getExerciseSessions = async (
  exerciseId: string
): Promise<FitnessSessionExercise[]> => {
  const res = await axiosInstance.get<ApiResponse<FitnessSessionExercise[]>>(
    `/FitnessSessionExercises/exercise/${exerciseId}`
  );
  return res.data.data;
};

export const createSessionExercise = async (
  data: CreateFitnessSessionExerciseRequest
): Promise<void> => {
  await axiosInstance.post("/FitnessSessionExercises", data);
};

export const updateSessionExercise = async (
  id: string,
  data: UpdateFitnessSessionExerciseRequest
): Promise<void> => {
  await axiosInstance.put(`/FitnessSessionExercises/${id}`, data);
};

export const deleteSessionExercise = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/FitnessSessionExercises/${id}`);
};
