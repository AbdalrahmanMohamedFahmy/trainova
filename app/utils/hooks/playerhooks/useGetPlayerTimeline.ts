import { useQuery } from "@tanstack/react-query";
import { getPlayerTimeline } from "../../mpaAPI/mpa";
import type { PlayerTimelineData } from "@/app/types/playerTypes";

/** @todo Backend GET /api/v1/player/me/timeline does not exist yet — returns mock data */
export default function useGetPlayerTimeline() {
  return useQuery<PlayerTimelineData>({
    queryKey: ["player-timeline"],
    queryFn: () => getPlayerTimeline(),
    enabled: false,
  });
}
