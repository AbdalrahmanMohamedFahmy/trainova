import { useQuery } from "@tanstack/react-query";
import { getCapacityOverTime } from "../../fitnessAPI/fitness";

export default function useGetCapacityOverTime(params?: { PlayerId?: string; Days?: number }) {
  return useQuery({
    queryKey: ["capacity-over-time", params],
    queryFn: () => getCapacityOverTime(params),
  });
}
