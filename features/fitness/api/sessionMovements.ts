import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  SessionMovement,
  CreateSessionMovementRequest,
  UpdateSessionMovementRequest,
  LoadVsCapacityPoint,
} from "../types";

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
  playerId: string,
  params?: { fromDate?: string; toDate?: string }
): Promise<LoadVsCapacityPoint[]> => {
  const res = await axiosInstance.get<ApiResponse<LoadVsCapacityPoint[]>>(
    `/SessionMovements/${playerId}/PlayerLoadVsCapacityTimeline`,
    { params }
  );
  return res.data.data;
};
