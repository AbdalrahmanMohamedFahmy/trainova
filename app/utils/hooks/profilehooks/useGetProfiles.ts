import { useQuery } from "@tanstack/react-query";
import { getProfiles } from "../../profileAPI/profile";

export default function useGetProfiles(params?: {
  SearchTerm?: string;
  IsActive?: boolean;
  PageNumber?: number;
  PageSize?: number;
}) {
  return useQuery({
    queryKey: ["profiles", params],
    queryFn: () => getProfiles(params),
  });
}
