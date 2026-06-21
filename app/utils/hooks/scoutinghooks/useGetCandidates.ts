import { useQuery } from "@tanstack/react-query";
import { getCandidates } from "../../scoutingAPI/scouting";
import type { CandidateQueryParams } from "@/app/types/scoutingTypes";

export default function useGetCandidates(params?: CandidateQueryParams) {
  return useQuery({
    queryKey: ["candidates", params],
    queryFn: () => getCandidates(params),
  });
}
