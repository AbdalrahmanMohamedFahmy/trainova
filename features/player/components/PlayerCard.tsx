import { motion } from "framer-motion";
import { getPositionLabel } from "../utils";
import PlayerHealthBadge from "./PlayerHealthBadge";

interface PlayerCardProps {
  player: {
    playerId?: string;
    id?: string;
    showName: string;
    fullName: string;
    playerNumber: number;
    currentMainPosition: number;
    medicalStatus?: string;
    photoPath?: string | null;
    performanceLevel?: number;
  };
  onClick?: () => void;
}

export default function PlayerCard({ player, onClick }: PlayerCardProps) {
  const initials = player.showName
    ? player.showName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "??";

  const posLabel = getPositionLabel(player.currentMainPosition);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="card card-hover flex items-center gap-4 cursor-pointer"
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
        {player.photoPath ? (
          <img src={player.photoPath} alt="" className="w-full h-full rounded-full object-cover" />
        ) : (
          initials
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-primarytx truncate">{player.showName}</span>
          <span className="text-xs text-muted-foreground shrink-0">#{player.playerNumber}</span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground">{posLabel}</span>
          {player.performanceLevel != null && (
            <span className="text-xs text-muted-foreground">· Lvl {player.performanceLevel}</span>
          )}
        </div>
      </div>

      {player.medicalStatus && <PlayerHealthBadge status={player.medicalStatus} />}
    </motion.div>
  );
}
