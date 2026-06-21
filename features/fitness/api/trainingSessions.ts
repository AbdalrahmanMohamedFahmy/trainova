import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  TrainingSession,
  TrainingSessionQueryParams,
  CreateTrainingSessionRequest,
  UpdateTrainingSessionRequest,
} from "../types";

export const getTrainingSessions = async (
  params?: TrainingSessionQueryParams
): Promise<TrainingSession[]> => {
  const res = await axiosInstance.get<ApiResponse<TrainingSession[]>>(
    "/TrainingSession",
    { params }
  );
  return res.data.data;
};

export const getTrainingSessionById = async (id: string): Promise<TrainingSession> => {
  const res = await axiosInstance.get<ApiResponse<TrainingSession>>(
    `/TrainingSession/${id}`
  );
  return res.data.data;
};

export const createTrainingSession = async (
  data: CreateTrainingSessionRequest
): Promise<TrainingSession> => {
  const res = await axiosInstance.post<ApiResponse<TrainingSession>>("/TrainingSession", data);
  return res.data.data;
};

export const updateTrainingSession = async (
  id: string,
  data: UpdateTrainingSessionRequest
): Promise<void> => {
  await axiosInstance.put(`/TrainingSession/${id}`, data);
};

export const deleteTrainingSession = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/TrainingSession/${id}`);
};
