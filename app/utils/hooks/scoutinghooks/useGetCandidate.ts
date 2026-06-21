import { useQuery } from "@tanstack/react-query";
import { getCandidate } from "../../scoutingAPI/scouting";

export default function useGetCandidate(id: string) {
  return useQuery({
    queryKey: ["candidate", id],
    queryFn: () => getCandidate(id),
    enabled: !!id,
  });
}
