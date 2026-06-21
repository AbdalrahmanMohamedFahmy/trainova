import { useQuery } from "@tanstack/react-query";
import { getPlayerSchedule } from "../../mpaAPI/mpa";
import type { PlayerScheduleData } from "@/app/types/playerTypes";

/** @todo Backend GET /api/v1/player/me/schedule does not exist yet — returns mock data */
export default function useGetPlayerSchedule() {
  return useQuery<PlayerScheduleData>({
    queryKey: ["player-schedule"],
    queryFn: () => getPlayerSchedule(),
    enabled: false,
  });
}
