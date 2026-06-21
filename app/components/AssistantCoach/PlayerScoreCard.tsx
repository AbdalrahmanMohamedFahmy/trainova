import { cn } from "@/lib/utils";

type Props = {
  playerName: string;
  overallScore: number;
  position?: string;
  trend?: string;
  cluster?: string;
  last5Scores?: number[];
  trendValue?: number;
  positionFitScore?: number;
  vaepRating?: number;
  passAccuracy?: number;
  onClick?: () => void;
};

const scoreColor = (score: number) => {
  if (score >= 7) return "text-success";
  if (score >= 5) return "text-warning";
  return "text-danger";
};

const scoreBorder = (score: number) => {
  if (score >= 7) return "border-success/30";
  if (score >= 5) return "border-warning/30";
  return "border-danger/30";
};

const scoreGlow = (score: number) => {
  if (score >= 7) return "shadow-[0_0_12px_-3px] shadow-success/30";
  if (score >= 5) return "shadow-[0_0_12px_-3px] shadow-warning/30";
  return "shadow-[0_0_12px_-3px] shadow-danger/30";
};

const formDotColor = (score: number) => {
  if (score >= 7) return "bg-success";
  if (score >= 5) return "bg-warning";
  return "bg-danger";
};

const trendConfig: Record<string, { icon: string; color: string; label: string }> = {
  Improving: { icon: "↗", color: "text-success", label: "Improving" },
  Stable: { icon: "→", color: "text-warning", label: "Stable" },
  Declining: { icon: "↘", color: "text-danger", label: "Declining" },
};

export default function PlayerScoreCard({
  playerName,
  overallScore,
  position,
  trend,
  cluster,
  last5Scores,
  trendValue,
  positionFitScore,
  vaepRating,
  passAccuracy,
  onClick,
}: Props) {
  const initials = playerName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const trendInfo = trend ? trendConfig[trend] : null;
  const displayScore = overallScore.toFixed(2);
  const scoreWhole = Math.floor(overallScore);
  const scoreDecimal = displayScore.slice(displayScore.indexOf("."));

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative rounded-xl border bg-card p-4 transition-all duration-200",
        "hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
        scoreBorder(overallScore),
        scoreGlow(overallScore),
      )}
    >
      {/* Top Row: Avatar + Name + Score */}
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
            overallScore >= 7
              ? "bg-success/15 text-success"
              : overallScore >= 5
                ? "bg-warning/15 text-warning"
                : "bg-danger/15 text-danger",
          )}
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-primarytx">{playerName}</p>
          <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-mutedtx">
            {position && <span className="font-medium">{position}</span>}
            {cluster && <span>· {cluster}</span>}
          </div>

          {/* Form Dots */}
          {last5Scores && last5Scores.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5">
              {last5Scores.map((score, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-2 w-2 rounded-full border border-border/50",
                    formDotColor(score)
                  )}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-right shrink-0">
          <div className={cn("text-2xl font-bold leading-none tracking-tight", scoreColor(overallScore))}>
            {scoreWhole}
            <span className="text-base opacity-70">{scoreDecimal}</span>
          </div>
          <div className="text-[10px] text-mutedtx font-medium uppercase tracking-wider mt-0.5">
            Rating
          </div>
        </div>
      </div>

      {/* Bottom Stats Row */}
      <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2.5 text-xs">
        <div className="flex items-center gap-3">
          {trendInfo && (
            <span className={cn("flex items-center gap-0.5 font-medium", trendInfo.color)}>
              <span className="text-sm leading-none">{trendInfo.icon}</span>
              <span>{trendInfo.label}</span>
            </span>
          )}

          {positionFitScore !== undefined && (
            <span className="text-mutedtx">
              Fit <span className="font-semibold text-primarytx">{(positionFitScore * 10).toFixed(0)}%</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-mutedtx">
          {vaepRating !== undefined && (
            <span className={vaepRating >= 0 ? "text-success" : "text-danger"}>
              VAEP {vaepRating >= 0 ? "+" : ""}{vaepRating.toFixed(2)}
            </span>
          )}
          {passAccuracy !== undefined && (
            <span>
              Pass <span className="font-semibold text-primarytx">{passAccuracy.toFixed(0)}%</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
