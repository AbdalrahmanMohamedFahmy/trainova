import { useQuery } from "@tanstack/react-query";
import { getInjuries } from "../../medicalAPI/medical";

export default function useGetInjurys(filters?: {
  InjuryType?: string;
  SearchTerm?: string;
}) {
  return useQuery({
    queryKey: ["injuries", filters],
    queryFn: () => getInjuries(filters),
  });
}
