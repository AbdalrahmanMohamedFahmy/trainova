import { useQuery } from "@tanstack/react-query";
import { getTrendInjury } from "../../medicalAPI/medical";

export default function useGetTrendInjury() {
  return useQuery({
    queryKey: ["player-injury-trend"],
    queryFn: () => getTrendInjury(),
  });
}
