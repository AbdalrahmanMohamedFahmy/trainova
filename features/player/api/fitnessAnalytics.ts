import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type { FitnessAnalyticsResponse, FitnessAnalyticsParams, FitnessGroup } from "@/features/fitness/types";

export const getFitnessAnalytics = async (
  params?: FitnessAnalyticsParams
): Promise<FitnessAnalyticsResponse> => {
  const res = await axiosInstance.get<ApiResponse<FitnessGroup[]>>(
    "/Profile/FitnessAnalytics",
    { params }
  );
  const groups = res.data.data;
  return {
    players: groups.flatMap((g) => g.playersFitnessData),
  };
};
