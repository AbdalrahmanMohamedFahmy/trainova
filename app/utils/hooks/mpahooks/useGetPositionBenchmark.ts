import { useQuery } from "@tanstack/react-query";
import { getPositionBenchmark } from "../../mpaAPI/mpa";
import type { PositionBenchmark } from "@/app/types/assistantCoachingTypes";

export default function useGetPositionBenchmark() {
  return useQuery<PositionBenchmark[]>({
    queryKey: ["position-benchmark"],
    queryFn: getPositionBenchmark,
  });
}
