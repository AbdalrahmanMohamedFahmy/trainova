import type { InjuryRiskData } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";

type Props = {
  injuryRisk: InjuryRiskData;
  isLoading?: boolean;
};

const riskColor = {
  low: "text-success border-success/20 bg-success/5",
  moderate: "text-warning border-warning/20 bg-warning/5",
  high: "text-danger border-danger/20 bg-danger/5",
  critical: "text-danger border-danger/40 bg-danger/10",
} as const;

const riskBar = {
  low: "bg-success",
  moderate: "bg-warning",
  high: "bg-danger",
  critical: "bg-danger",
} as const;

export default function InjuryRiskCard({ injuryRisk, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-5 space-y-4 animate-pulse">
        <div className="h-4 w-20 bg-activebg rounded" />
        <div className="h-8 w-16 bg-activebg rounded" />
      </div>
    );
  }

  const barWidth = Math.min(injuryRisk.score * 10, 100);

  return (
    <div className={cn("rounded-xl border p-5 space-y-4", riskColor[injuryRisk.risk_level])}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Injury Risk</h3>
        <span className="rounded-full bg-activebg px-2 py-0.5 text-[10px] font-bold uppercase">
          {injuryRisk.risk_level}
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-bold">{injuryRisk.score.toFixed(2)}</span>
        <span className="text-xs text-mutedtx">/ 10</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-activebg">
        <div
          className={cn("h-full rounded-full transition-all", riskBar[injuryRisk.risk_level])}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        <div>
          <p className="text-mutedtx">ACWR</p>
          <p className="font-semibold">
            {injuryRisk.acute_chronic_workload_ratio.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-mutedtx">Fatigue</p>
          <p className="font-semibold">{injuryRisk.fatigue_index.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-mutedtx">Actions</p>
          <p className="font-semibold">{injuryRisk.total_actions.toLocaleString()}</p>
        </div>
      </div>
      {injuryRisk.recommendation && (
        <p className="text-xs italic text-mutedtx">{injuryRisk.recommendation}</p>
      )}
    </div>
  );
}
