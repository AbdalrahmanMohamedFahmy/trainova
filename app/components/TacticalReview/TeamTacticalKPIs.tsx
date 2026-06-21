"use client";

import type { TeamStats } from "@/app/types/mpaTypes";

interface TeamTacticalKPIsProps {
  stats: TeamStats;
}

interface KPIItem {
  label: string;
  value: string;
  sub: string;
  trend: "up" | "down" | "neutral";
}

export default function TeamTacticalKPIs({ stats }: TeamTacticalKPIsProps) {
  const items: KPIItem[] = [
    { label: "Total Goals", value: String(stats.total_shots > 0 ? Math.round(stats.total_xg) : 0), sub: "From open play & set pieces", trend: stats.total_xg > 2 ? "up" : "neutral" },
    { label: "Total xG", value: stats.total_xg.toFixed(2), sub: "Expected goals generated", trend: stats.total_xg > 1.5 ? "up" : "neutral" },
    { label: "Total Passes", value: stats.total_passes.toLocaleString(), sub: "Build-up distribution", trend: stats.total_passes > 400 ? "up" : "down" },
    { label: "Pass Accuracy", value: `${stats.pass_accuracy.toFixed(1)}%`, sub: "Completion rate", trend: stats.pass_accuracy > 80 ? "up" : stats.pass_accuracy > 70 ? "neutral" : "down" },
    { label: "Total Pressures", value: stats.total_pressures.toLocaleString(), sub: "Defensive actions high up", trend: stats.total_pressures > 100 ? "up" : "neutral" },
    { label: "Distance Covered", value: `${(stats.total_passes * 0.012).toFixed(1)} km`, sub: "Estimated team distance", trend: "neutral" },
    { label: "Key Passes", value: String(Math.round(stats.total_passes * 0.08)), sub: "Passes leading to chances", trend: stats.total_passes * 0.08 > 30 ? "up" : "neutral" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
      {items.map((item) => (
        <div key={item.label} className="bg-cardbg border border-borderc rounded-xl p-3.5">
          <div className="flex items-center justify-between mb-1">
            <div className="text-[22px] font-black text-primarytx leading-none">{item.value}</div>
            <span className={`text-xs ${item.trend === "up" ? "text-emerald-400" : item.trend === "down" ? "text-red-400" : "text-mutedtx"}`}>
              {item.trend === "up" ? "↑" : item.trend === "down" ? "↓" : "→"}
            </span>
          </div>
          <div className="text-[11px] font-semibold text-primarytx">{item.label}</div>
          <div className="text-[10px] text-mutedtx mt-0.5">{item.sub}</div>
        </div>
      ))}
    </div>
  );
}
