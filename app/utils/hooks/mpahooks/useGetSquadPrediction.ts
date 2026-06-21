import { useQuery } from "@tanstack/react-query";
import { getSquadPrediction } from "../../mpaAPI/mpa";
import type { SquadPredictionResponse } from "@/app/types/assistantCoachingTypes";

export default function useGetSquadPrediction() {
  return useQuery<SquadPredictionResponse>({
    queryKey: ["squad-prediction"],
    queryFn: getSquadPrediction,
  });
}
