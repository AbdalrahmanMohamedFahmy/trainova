import { useQuery } from "@tanstack/react-query";
import { getSessionExercises } from "../../fitnessAPI/fitness";

export default function useGetSessionExercises(sessionId: string) {
  return useQuery({
    queryKey: ["session-exercises", sessionId],
    queryFn: () => getSessionExercises(sessionId),
    enabled: !!sessionId,
  });
}
