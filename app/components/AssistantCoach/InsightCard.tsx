import type { InsightItem } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Info } from "lucide-react";

type Props = {
  insight: InsightItem;
};

const typeIcon = {
  positive: TrendingUp,
  negative: TrendingDown,
  neutral: Info,
} as const;

const typeColor = {
  positive: "border-success/20 bg-success/5",
  negative: "border-danger/20 bg-danger/5",
  neutral: "border-info/20 bg-info/5",
} as const;

const iconColor = {
  positive: "text-success",
  negative: "text-danger",
  neutral: "text-info",
} as const;

export default function InsightCard({ insight }: Props) {
  const Icon = typeIcon[insight.type];

  return (
    <div className={cn("rounded-lg border p-3 flex items-start gap-3", typeColor[insight.type])}>
      <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", iconColor[insight.type])} />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-mutedtx">
            {insight.category}
          </span>
        </div>
        <p className="text-sm text-primarytx">{insight.message}</p>
        {insight.metric && insight.value !== undefined && (
          <p className="mt-1 text-xs text-mutedtx">
            {insight.metric}: {insight.value.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}
