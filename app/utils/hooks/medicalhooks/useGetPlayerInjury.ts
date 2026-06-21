import { getPlayerInjuries } from "../../medicalAPI/medical";
import { useQuery } from "@tanstack/react-query";

/** Returns every player injury (unfiltered — used on Dashboard) */
export default function useGetPlayerInjury() {
  return useQuery({
    queryKey: ["player-injuries"],
    queryFn: () => getPlayerInjuries(),
  });
}
