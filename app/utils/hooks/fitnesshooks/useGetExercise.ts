import { useQuery } from "@tanstack/react-query";
import { getExercise } from "../../fitnessAPI/fitness";

export default function useGetExercise(id: string) {
  return useQuery({
    queryKey: ["exercise", id],
    queryFn: () => getExercise(id),
    enabled: !!id,
  });
}
