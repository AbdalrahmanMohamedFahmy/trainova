import { axiosInstance } from "../axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  Exercise,
  CreateExerciseRequest,
  UpdateExerciseRequest,
  ExerciseQueryParams,
  PhysicalCapacityTest,
  CreatePhysicalCapacityTestRequest,
  UpdatePhysicalCapacityTestRequest,
  SessionMovement,
  CreateSessionMovementRequest,
  UpdateSessionMovementRequest,
  FitnessSessionExercise,
  CreateFitnessSessionExerciseRequest,
  UpdateFitnessSessionExerciseRequest,
  TrainingSession,
  CreateTrainingSessionRequest,
  UpdateTrainingSessionRequest,
  FitnessAnalyticsResponse,
  FitnessAnalyticsParams,
  PlayerFitnessMetric,
  LoadVsCapacityPoint,
} from "@/app/types/fitnessTypes";

export const getExercises = async (
  params?: ExerciseQueryParams
): Promise<Exercise[]> => {
  const res = await axiosInstance.get<ApiResponse<Exercise[]>>("/Exercises", { params });
  return res.data.data;
};

export const getExercise = async (id: string): Promise<Exercise> => {
  const res = await axiosInstance.get<ApiResponse<Exercise>>(`/Exercises/${id}`);
  return res.data.data;
};

export const createExercise = async (data: CreateExerciseRequest): Promise<void> => {
  await axiosInstance.post("/Exercises", data, {
    headers: { "X-Idempotency-Key": crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}` },
  });
};

export const updateExercise = async (
  id: string,
  data: UpdateExerciseRequest
): Promise<void> => {
  await axiosInstance.put(`/Exercises/${id}`, data , {
    headers: { "X-Idempotency-Key": crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}` }});
};

export const deleteExercise = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/Exercises/${id}`);
};

export const getTrainingSessions = async (): Promise<TrainingSession[]> => {
  const res = await axiosInstance.get<ApiResponse<TrainingSession[]>>("/TrainingSession");
  return res.data.data;
};

export const createTrainingSession = async (
  data: CreateTrainingSessionRequest
): Promise<void> => {
  await axiosInstance.post("/TrainingSession", data);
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

export const getPlayerCapacityTests = async (
  playerId: string
): Promise<PhysicalCapacityTest[]> => {
  const res = await axiosInstance.get<ApiResponse<PhysicalCapacityTest[]>>(
    `/PhysicalCapacityTests/${playerId}`
  );
  return res.data.data;
};

export const createPhysicalCapacityTest = async (
  data: CreatePhysicalCapacityTestRequest
): Promise<void> => {
  await axiosInstance.post("/PhysicalCapacityTests", data);
};

export const updatePhysicalCapacityTest = async (
  id: string,
  data: UpdatePhysicalCapacityTestRequest
): Promise<void> => {
  await axiosInstance.put(`/PhysicalCapacityTests/${id}`, data);
};

export const deletePhysicalCapacityTest = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/PhysicalCapacityTests/${id}`);
};

export const getCapacityOverTime = async (
  params?: { PlayerId?: string; Days?: number }
): Promise<PhysicalCapacityTest[]> => {
  const res = await axiosInstance.get<ApiResponse<PhysicalCapacityTest[]>>(
    "/PhysicalCapacityTests/CapacityOverTime",
    { params }
  );
  return res.data.data;
};

export const getPlayerFitnessMetric = async (
  playerId: string
): Promise<PlayerFitnessMetric[]> => {
  const res = await axiosInstance.get<ApiResponse<PlayerFitnessMetric[]>>(
    `/PhysicalCapacityTests/${playerId}/PlayerFitnessMetric`
  );
  return res.data.data;
};

export const createSessionMovement = async (
  data: CreateSessionMovementRequest
): Promise<void> => {
  await axiosInstance.post("/SessionMovements", data);
};

export const updateSessionMovement = async (
  id: string,
  data: UpdateSessionMovementRequest
): Promise<void> => {
  await axiosInstance.put(`/SessionMovements/${id}`, data);
};

export const deleteSessionMovement = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/SessionMovements/${id}`);
};

export const getPlayerLoadVsCapacityTimeline = async (
  playerId: string
): Promise<LoadVsCapacityPoint[]> => {
  const res = await axiosInstance.get<ApiResponse<LoadVsCapacityPoint[]>>(
    `/SessionMovements/${playerId}/PlayerLoadVsCapacityTimeline`
  );
  return res.data.data;
};

export const getFitnessAnalytics = async (
  params?: FitnessAnalyticsParams
): Promise<FitnessAnalyticsResponse> => {
  const res = await axiosInstance.get<ApiResponse<FitnessAnalyticsResponse>>(
    "/Profile/FitnessAnalytics",
    { params }
  );
  return res.data.data;
};
