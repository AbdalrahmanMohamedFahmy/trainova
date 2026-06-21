import type { ConsistencyData } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";

type Props = {
  consistency: ConsistencyData;
  isLoading?: boolean;
};

const labelColor = {
  "Very Consistent": "text-success",
  Consistent: "text-info",
  Variable: "text-warning",
  "Very Variable": "text-danger",
} as const;

const labelBar = {
  "Very Consistent": "bg-success",
  Consistent: "bg-info",
  Variable: "bg-warning",
  "Very Variable": "bg-danger",
} as const;

export default function ConsistencyCard({ consistency, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-5 space-y-4 animate-pulse">
        <div className="h-4 w-28 bg-activebg rounded" />
        <div className="h-8 w-24 bg-activebg rounded" />
      </div>
    );
  }

  const barWidth = Math.min(Math.max(consistency.score * 10, 5), 100);

  return (
    <div className="rounded-xl border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-mutedtx">Consistency</h3>
        <span className={cn("text-xs font-bold", labelColor[consistency.label])}>
          {consistency.label}
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-bold text-primarytx">
          {consistency.score.toFixed(2)}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-activebg">
        <div
          className={cn("h-full rounded-full transition-all", labelBar[consistency.label])}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px] text-mutedtx">
        <div>
          <p>MAD</p>
          <p className="font-semibold text-primarytx">
            {consistency.mean_absolute_deviation.toFixed(3)}
          </p>
        </div>
        <div>
          <p>CV</p>
          <p className="font-semibold text-primarytx">
            {consistency.coefficient_variation.toFixed(3)}
          </p>
        </div>
        <div>
          <p>Autocorr</p>
          <p className="font-semibold text-primarytx">
            {consistency.autocorrelation.toFixed(3)}
          </p>
        </div>
      </div>
    </div>
  );
}
