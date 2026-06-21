import { useQuery } from "@tanstack/react-query";
import { getMedicalAnalytics } from "../../medicalAPI/medical";
import type { MedicalAnalyticsParams } from "@/app/types/medicalTypes";

export default function useGetMedicalAnalytics(
  params?: MedicalAnalyticsParams
) {
  return useQuery({
    queryKey: ["medical-analytics", params],
    queryFn: () => getMedicalAnalytics(params),
  });
}
