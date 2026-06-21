import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  PhysicalCapacityTest,
  PhysicalCapacityTestQueryParams,
  CreatePhysicalCapacityTestRequest,
  CapacityOverTimePoint,
  PlayerFitnessMetric,
} from "../types";

export const getPlayerCapacityTests = async (
  playerId: string,
  params?: PhysicalCapacityTestQueryParams
): Promise<PhysicalCapacityTest[]> => {
  const res = await axiosInstance.get<ApiResponse<PhysicalCapacityTest[]>>(
    `/PhysicalCapacityTests/${playerId}`,
    { params }
  );
  return res.data.data;
};

export const getCapacityOverTime = async (
  playerId: string
): Promise<CapacityOverTimePoint[]> => {
  const res = await axiosInstance.get<ApiResponse<CapacityOverTimePoint[]>>(
    `/PhysicalCapacityTests/CapacityOverTime`,
    { params: { playerId } }
  );
  return res.data.data;
};

export const getPlayerFitnessMetric = async (
  playerId: string
): Promise<PlayerFitnessMetric> => {
  const res = await axiosInstance.get<ApiResponse<PlayerFitnessMetric>>(
    `/PhysicalCapacityTests/${playerId}/PlayerFitnessMetric`
  );
  return res.data.data;
};

export const createPhysicalCapacityTest = async (
  data: CreatePhysicalCapacityTestRequest
): Promise<void> => {
  await axiosInstance.post("/PhysicalCapacityTests", data);
};

export const deletePhysicalCapacityTest = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/PhysicalCapacityTests/${id}`);
};
