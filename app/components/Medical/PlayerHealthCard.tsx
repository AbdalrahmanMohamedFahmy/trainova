import { cn } from "@/lib/utils";
import {
  type SquadHealthProfile,
  PositionLabel,
} from "../../types/medicalTypes";

type PlayerHealthCardProps = {
  player: SquadHealthProfile;
};

const statusStylesDiv: Record<string, string> = {
  Fit: "border-emerald-400",
  Injured: "border-red-400",
};

const statusStyle: Record<string, string> = {
  Fit: "text-success bg-success/12",
  Injured: "text-danger bg-danger/12",
};

export default function PlayerHealthCard({
  player,
}: PlayerHealthCardProps) {
  const initials = player.fullName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const position =
    PositionLabel[player.currentMainPosition] ?? "Unknown";

  const hasInjuries =
    player.injuries && player.injuries.length > 0;

  const latestInjury = hasInjuries ? player.injuries[0] : null;

  return (
    <div
      className={cn(
        "card flex flex-col items-center justify-start gap-4 h-full border-0 border-t-2 p-5",
        statusStylesDiv[player.playerMedicalStatus]
      )}
    >
      {/* Avatar */}
      <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-lg">
        {initials}
      </div>

      {/* Name */}
      <div className="text-center">
        <h2 className="font-semibold text-lg">
          {player.fullName}
        </h2>

        <p className="text-sm text-muted-foreground">
          @{player.showName}
        </p>
      </div>

      {/* Position + Number */}
      <div className="flex items-center gap-2 text-sm">
        <span>{position}</span>

        <span className="text-muted-foreground">
          •
        </span>

        <span>#{player.playerNumber}</span>
      </div>

      {/* Status */}
      <div
        className={cn(
          "rounded-full px-4 py-1 text-sm font-medium",
          statusStyle[player.playerMedicalStatus]
        )}
      >
        {player.playerMedicalStatus}
      </div>

      {/* Injury */}
      {latestInjury && (
        <div className="card-glass w-full p-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span>
              {latestInjury.bodyPart}
            </span>

            <span>
              Grade {latestInjury.severtiyGrade}
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            {latestInjury.notes}
          </p>
        </div>
      )}

      {/* Empty State */}
      {!hasInjuries && (
        <div className="text-sm text-muted-foreground">
          No active injuries
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-auto pt-2">
        <button className="badge badge-secondary">
          Profile
        </button>

        {player.playerMedicalStatus === "Fit" ? (
          <button className="badge badge-success">
            Record
          </button>
        ) : (
          <button className="badge badge-warning">
            Update
          </button>
        )}
      </div>
    </div>
  );
}
