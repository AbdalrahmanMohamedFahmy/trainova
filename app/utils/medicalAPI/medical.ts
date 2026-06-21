// ============================================================
// MEDICAL API  —  all calls to the Trainova .NET backend
// Base URL set in axiosInstance.ts
// ============================================================

import { axiosInstance } from "../axiosInstances/axiosInstance";

import type {
  // Injury master data
  Injury,
  UpsertInjuryDto,

  // Player injury
  PlayerInjury,
  CreatePlayerInjuryDto,
  UpdatePlayerInjuryDto,
  PlayerInjuryQueryParams,
  CountOverResponse,
  TrendResponse,

  // Profiles
  Profile,
  MedicalAnalyticsResponse,
  MedicalAnalyticsParams,
  ProfileQueryParams,

  // Recovery plan phases
  RecoveryPlanPhase,
  CreateRecoveryPlanPhaseDto,
  UpdateRecoveryPlanPhaseDto,
  ResortPhasesDto,

  // API wrapper
  ApiResponse,
} from "@/app/types/medicalTypes";

// ============================================================
// INJURY MASTER DATA  —  /api/Injury
// ============================================================

export const getInjuries = async (
  filters?: { InjuryType?: string; SearchTerm?: string }
): Promise<Injury[]> => {
  const res = await axiosInstance.get<ApiResponse<Injury[]>>("/Injury", {
    params: filters,
  });
  return res.data.data;
};

export const getInjury = async (id: string): Promise<Injury> => {
  const res = await axiosInstance.get<ApiResponse<Injury>>(`/Injury/${id}`);
  return res.data.data;
};

export const createInjury = async (data: UpsertInjuryDto): Promise<void> => {
  await axiosInstance.post("/Injury", data);
};

export const updateInjury = async (
  id: string,
  data: UpsertInjuryDto
): Promise<void> => {
  await axiosInstance.put(`/Injury/${id}`, data);
};

export const deleteInjury = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/Injury/${id}`);
};

// ============================================================
// PLAYER INJURY  —  /api/PlayerInjury
// ============================================================

export const getPlayerInjuries = async (
  params?: PlayerInjuryQueryParams
): Promise<PlayerInjury[]> => {
  const res = await axiosInstance.get<ApiResponse<PlayerInjury[]>>(
    "/PlayerInjury",
    { params }
  );
  return res.data.data;
};

export const createPlayerInjury = async (
  data: CreatePlayerInjuryDto
): Promise<void> => {
  await axiosInstance.post("/PlayerInjury", data);
};

export const updatePlayerInjury = async (
  id: string,
  data: UpdatePlayerInjuryDto
): Promise<void> => {
  await axiosInstance.put(`/PlayerInjury/${id}`, data);
};

// --- Aggregates ---

export const getCountOver = async (
  days?: number,
  injuryId?: string
): Promise<CountOverResponse> => {
  const res = await axiosInstance.get<ApiResponse<CountOverResponse>>(
    "/PlayerInjury/CountOver",
    { params: { days, injuryId } }
  );
  return res.data.data;
};

export const getTrendInjury = async (): Promise<TrendResponse> => {
  const res = await axiosInstance.get<ApiResponse<TrendResponse>>(
    "/PlayerInjury/trend"
  );
  return res.data.data;
};

// ============================================================
// PROFILE  —  /api/Profile
// ============================================================

export const getProfiles = async (
  params?: ProfileQueryParams
): Promise<Profile[]> => {
  const res = await axiosInstance.get<ApiResponse<Profile[]>>("/Profile", {
    params,
  });
  return res.data.data;
};

export const getMedicalAnalytics = async (
  params?: MedicalAnalyticsParams
): Promise<MedicalAnalyticsResponse> => {
  const res = await axiosInstance.get<ApiResponse<MedicalAnalyticsResponse>>(
    "/Profile/MedicalAnalytics",
    { params }
  );
  return res.data.data;
};

// ============================================================
// RECOVERY PLAN PHASES  —  /api/RecoveryPlanPhases
// ============================================================

export const getRecoveryPlanPhases = async (
  playerInjuryId: string
): Promise<RecoveryPlanPhase[]> => {
  const res = await axiosInstance.get<ApiResponse<RecoveryPlanPhase[]>>(
    `/RecoveryPlanPhases/${playerInjuryId}`
  );
  // The API may return phases directly as an array inside data,
  // or nested inside an object (e.g. { phases: [...] }).
  const raw = res.data.data;
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object" && "phases" in raw && Array.isArray((raw as any).phases)) {
    return (raw as any).phases;
  }
  return [];
};

export const createRecoveryPlanPhase = async (
  data: CreateRecoveryPlanPhaseDto
): Promise<void> => {
  await axiosInstance.post("/RecoveryPlanPhases", data);
};

export const updateRecoveryPlanPhase = async (
  id: string,
  data: UpdateRecoveryPlanPhaseDto
): Promise<void> => {
  await axiosInstance.put(`/RecoveryPlanPhases/${id}`, data);
};

export const deleteRecoveryPlanPhase = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/RecoveryPlanPhases/${id}`);
};

export const resortPhases = async (
  playerInjuryId: string,
  data: ResortPhasesDto
): Promise<void> => {
  await axiosInstance.patch(
    `/RecoveryPlanPhases/${playerInjuryId}/Resort`,
    data
  );
};
