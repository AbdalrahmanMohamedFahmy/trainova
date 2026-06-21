import { useQuery } from "@tanstack/react-query";
import { getPlayersList } from "../../mpaAPI/mpa";
import type { PlayerFilterParams } from "@/app/types/assistantCoachingTypes";

export default function useGetPlayersList(params?: PlayerFilterParams) {
  return useQuery({
    queryKey: ["players-list", params],
    queryFn: () => getPlayersList(params),
  });
}
