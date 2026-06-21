import { motion } from "framer-motion";
import { getPositionLabel } from "../utils";
import { StaggerContainer } from "@/app/components/Motion/MotionComponents";
import PlayerCard from "./PlayerCard";

interface PositionGroupSectionProps {
  position: number;
  players: Array<{
    playerId?: string;
    id?: string;
    showName: string;
    fullName: string;
    playerNumber: number;
    currentMainPosition: number;
    medicalStatus?: string;
    photoPath?: string | null;
    performanceLevel?: number;
  }>;
  onPlayerClick?: (playerId: string) => void;
}

const POSITION_ORDER = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512];

function getPositionSortKey(pos: number): number {
  const idx = POSITION_ORDER.indexOf(pos);
  return idx >= 0 ? idx : 999;
}

export function sortPositionGroups<T extends { currentMainPosition: number }>(items: T[]): Map<number, T[]> {
  const map = new Map<number, T[]>();
  for (const item of items) {
    const pos = item.currentMainPosition;
    if (!map.has(pos)) map.set(pos, []);
    map.get(pos)!.push(item);
  }
  const sorted = new Map<number, T[]>();
  [...map.entries()]
    .sort(([a], [b]) => getPositionSortKey(a) - getPositionSortKey(b))
    .forEach(([k, v]) => sorted.set(k, v));
  return sorted;
}

export default function PositionGroupSection({
  position,
  players,
  onPlayerClick,
}: PositionGroupSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      <div className="flex items-center gap-3">
        <h3 className="text-sm font-bold text-primarytx uppercase tracking-wider">
          {getPositionLabel(position)}
        </h3>
        <span className="text-xs text-muted-foreground">· {players.length} players</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {players.map((player) => (
          <PlayerCard
            key={player.playerId ?? player.id}
            player={player}
            onClick={() => onPlayerClick?.(player.playerId ?? player.id ?? "")}
          />
        ))}
      </StaggerContainer>
    </motion.div>
  );
}
