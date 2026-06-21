import { useQuery } from "@tanstack/react-query";
import { getCandidateOverview } from "../../scoutingAPI/scouting";
import type { CandidateQueryParams } from "@/app/types/scoutingTypes";

export default function useGetCandidateOverview(params?: CandidateQueryParams) {
  return useQuery({
    queryKey: ["candidate-overview", params],
    queryFn: () => getCandidateOverview(params),
  });
}
