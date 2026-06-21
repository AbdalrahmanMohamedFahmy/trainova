import { useQuery } from "@tanstack/react-query";
import { getProfiles } from "../../medicalAPI/medical";
import type { ProfileQueryParams } from "@/app/types/medicalTypes";

export default function useGetAllProfiles(params?: ProfileQueryParams) {
  return useQuery({
    queryKey: ["profiles", params],
    queryFn: () => getProfiles(params),
  });
}
