import { useQuery } from "@tanstack/react-query";
import { getTrainingSessions } from "../../fitnessAPI/fitness";

export default function useGetTrainingSessions() {
  return useQuery({
    queryKey: ["training-sessions"],
    queryFn: () => getTrainingSessions(),
  });
}
