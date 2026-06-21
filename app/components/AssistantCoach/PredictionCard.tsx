import type { PlayerProjection } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";

type Props = {
  projection: PlayerProjection;
};

const trendColor = {
  improving: "text-success",
  declining: "text-danger",
  stable: "text-mutedtx",
} as const;

const trendSymbol = {
  improving: "↑",
  declining: "↓",
  stable: "→",
} as const;

export default function PredictionCard({ projection }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-card px-4 py-3">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "text-sm font-bold",
            trendColor[projection.trend]
          )}
        >
          {trendSymbol[projection.trend]}
        </span>
        <div>
          <p className="text-sm font-medium text-primarytx">
            {projection.player_name}
          </p>
          <p className="text-xs text-mutedtx">
            Predicted: {projection.predicted_score.toFixed(2)}
          </p>
        </div>
      </div>
      {projection.fatigue_concern && (
        <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-bold text-warning">
          Fatigue
        </span>
      )}
    </div>
  );
}
