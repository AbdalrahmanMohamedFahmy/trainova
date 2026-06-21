import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  Exercise,
  ExerciseQueryParams,
  CreateExerciseRequest,
  UpdateExerciseRequest,
} from "../types";

const generateIdempotencyKey = () => crypto.randomUUID();

export const getExercises = async (
  params?: ExerciseQueryParams
): Promise<Exercise[]> => {
  const res = await axiosInstance.get<ApiResponse<Exercise[]>>("/Exercises", {
    params,
  });
  return res.data.data;
};

export const getExerciseById = async (id: string): Promise<Exercise> => {
  const res = await axiosInstance.get<ApiResponse<Exercise>>(`/Exercises/${id}`);
  return res.data.data;
};

export const createExercise = async (
  data: CreateExerciseRequest
): Promise<void> => {
  await axiosInstance.post("/Exercises", data, {
    headers: { "X-Idempotency-Key": generateIdempotencyKey() },
  });
};

export const updateExercise = async (
  id: string,
  data: UpdateExerciseRequest
): Promise<void> => {
  await axiosInstance.put(`/Exercises/${id}`, data, {
    headers: { "X-Idempotency-Key": generateIdempotencyKey() },
  });
};

export const deleteExercise = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/Exercises/${id}`);
};
