import { useQuery } from "@tanstack/react-query";
import { getExercises } from "../../fitnessAPI/fitness";
import type { ExerciseQueryParams } from "@/app/types/fitnessTypes";

export default function useGetExercises(params?: ExerciseQueryParams) {
  return useQuery({
    queryKey: ["exercises", params],
    queryFn: () => getExercises(params),
  });
}
