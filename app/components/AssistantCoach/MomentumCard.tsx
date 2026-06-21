import type { MomentumData } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

type Props = {
  momentum: MomentumData;
  isLoading?: boolean;
};

const directionIcon = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
} as const;

const directionColor = {
  up: "text-success",
  down: "text-danger",
  neutral: "text-mutedtx",
} as const;

const strengthColor = {
  strong: "text-success",
  moderate: "text-warning",
  weak: "text-mutedtx",
} as const;

export default function MomentumCard({ momentum, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-5 space-y-4 animate-pulse">
        <div className="h-4 w-24 bg-activebg rounded" />
        <div className="h-8 w-16 bg-activebg rounded" />
      </div>
    );
  }

  const Icon = directionIcon[momentum.direction];

  return (
    <div className="rounded-xl border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-mutedtx">Momentum</h3>
        <Icon className={cn("h-5 w-5", directionColor[momentum.direction])} />
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-bold text-primarytx">
          {momentum.score.toFixed(2)}
        </span>
        <span className={cn("text-sm font-medium", strengthColor[momentum.strength])}>
          {momentum.strength}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-mutedtx">Short-term trend:</span>
          <span className="ml-1 font-semibold text-primarytx">
            {momentum.short_term_trend.toFixed(3)}
          </span>
        </div>
        <div>
          <span className="text-mutedtx">Long-term trend:</span>
          <span className="ml-1 font-semibold text-primarytx">
            {momentum.long_term_trend.toFixed(3)}
          </span>
        </div>
      </div>
    </div>
  );
}
