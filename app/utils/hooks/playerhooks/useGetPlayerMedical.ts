import { useQuery } from "@tanstack/react-query";
import { getPlayerMedical } from "../../playerAPI/player";


/** @todo Backend GET /api/v1/player/me/medical does not exist yet — returns mock data */
export default function useGetPlayerMedical() {
  return useQuery({
    queryKey: ["player-medical"],
    queryFn: () => getPlayerMedical(),
  });
}
