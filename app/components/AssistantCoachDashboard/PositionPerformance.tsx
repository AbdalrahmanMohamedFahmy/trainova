"use client";

import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface PositionPerformanceProps {
  players: PlayerAnalysis[];
}

interface PositionGroup {
  label: string;
  players: PlayerAnalysis[];
  avgRating: number;
  minRating: number;
  maxRating: number;
  improving: number;
  declining: number;
}

export default function PositionPerformance({ players }: PositionPerformanceProps) {
  const groups: PositionGroup[] = ["GK", "DF", "MF", "FW"].map((label) => {
    const p = players.filter((pl) => pl.position_label === label);
    const ratings = p.map((pl) => pl.overall_score);
    return {
      label,
      players: p,
      avgRating: ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0,
      minRating: ratings.length > 0 ? Math.min(...ratings) : 0,
      maxRating: ratings.length > 0 ? Math.max(...ratings) : 0,
      improving: p.filter((pl) => pl.performance_trend === "Improving").length,
      declining: p.filter((pl) => pl.performance_trend === "Declining").length,
    };
  });

  const fullNames: Record<string, string> = { GK: "Goalkeepers", DF: "Defenders", MF: "Midfielders", FW: "Attackers" };

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Position Group Performance</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {groups.map((g) => (
          <div key={g.label} className="p-3.5 rounded-lg bg-secondarybg border border-borderc/50">
            <div className="text-xs text-mutedtx font-semibold uppercase tracking-wider mb-1">{fullNames[g.label]}</div>
            <div className={`text-2xl font-black ${
              g.avgRating >= 7 ? "text-emerald-400" : g.avgRating >= 6 ? "text-blue-400" : "text-yellow-400"
            }`}>
              {g.avgRating.toFixed(1)}
            </div>
            <div className="text-[10px] text-mutedtx mt-0.5">avg rating · {g.players.length} players</div>
            <div className="flex gap-2 mt-2 text-[10px]">
              <span className="text-emerald-400 font-bold">↑{g.improving}</span>
              {g.declining > 0 && <span className="text-red-400 font-bold">↓{g.declining}</span>}
            </div>
            {g.players.length > 0 && (
              <div className="mt-2 h-1.5 rounded-full bg-borderc overflow-hidden">
                <div
                  className={`h-full rounded-full ${g.avgRating >= 7 ? "bg-emerald-400" : g.avgRating >= 6 ? "bg-blue-400" : "bg-yellow-400"}`}
                  style={{ width: `${(g.avgRating / 10) * 100}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
