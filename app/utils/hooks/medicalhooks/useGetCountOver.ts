import { useQuery } from "@tanstack/react-query";
import { getCountOver } from "../../medicalAPI/medical";

export default function useGetCountOver(days?: number, injuryId?: string) {
  return useQuery({
    queryKey: ["player-injury-countover", days, injuryId],
    queryFn: () => getCountOver(days, injuryId),
  });
}
