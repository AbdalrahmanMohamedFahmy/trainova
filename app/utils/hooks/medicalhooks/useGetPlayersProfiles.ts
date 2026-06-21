import { useQuery } from "@tanstack/react-query";
import { getProfiles } from "../../medicalAPI/medical";
import type { ProfileQueryParams } from "@/app/types/medicalTypes";

export default function useGetPlayersProfiles(
  filters?: ProfileQueryParams
) {
  return useQuery({
    queryKey: ["players", filters],
    queryFn: () => getProfiles(filters),
  });
}