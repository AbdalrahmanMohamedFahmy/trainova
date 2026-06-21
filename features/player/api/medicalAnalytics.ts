import { axiosInstance } from "@/app/utils/axiosInstances/axiosInstance";
import type { ApiResponse, MedicalAnalyticsResponse, MedicalAnalyticsParams } from "@/app/types/medicalTypes";

export const getMedicalAnalytics = async (
  params?: MedicalAnalyticsParams
): Promise<MedicalAnalyticsResponse> => {
  const res = await axiosInstance.get<ApiResponse<MedicalAnalyticsResponse>>(
    "/Profile/MedicalAnalytics",
    { params }
  );
  return res.data.data;
};
