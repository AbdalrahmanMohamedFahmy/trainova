import { useQuery } from "@tanstack/react-query";
import { getExerciseSessions } from "../../fitnessAPI/fitness";

export default function useGetExerciseSessions(exerciseId: string) {
  return useQuery({
    queryKey: ["exercise-sessions", exerciseId],
    queryFn: () => getExerciseSessions(exerciseId),
    enabled: !!exerciseId,
  });
}
