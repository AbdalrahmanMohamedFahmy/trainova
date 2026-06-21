"use client";

import { useRouter } from "next/navigation";
import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface TopPerformersProps {
  players: PlayerAnalysis[];
}

export default function TopPerformers({ players }: TopPerformersProps) {
  const router = useRouter();
  const top5 = [...players].sort((a, b) => b.overall_score - a.overall_score).slice(0, 5);
  const podiumColors = ["text-yellow-400", "text-gray-300", "text-amber-600"];

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Top Performers</div>
      <div className="space-y-2.5">
        {top5.map((p, i) => (
          <div
            key={p.player_id}
            onClick={() => router.push(`/assistant-coach/players/${encodeURIComponent(p.player_name)}`)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondarybg cursor-pointer transition-colors border border-transparent hover:border-borderc/50"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
              i === 0 ? "bg-yellow-500/15 text-yellow-400" :
              i === 1 ? "bg-gray-300/15 text-gray-300" :
              i === 2 ? "bg-amber-600/15 text-amber-600" :
              "bg-secondarybg text-mutedtx"
            }`}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-primarytx truncate">{p.player_name}</div>
              <div className="text-[11px] text-mutedtx">{p.position_label}</div>
            </div>
            <div className="text-right">
              <div className="text-base font-extrabold text-emerald-400">{p.overall_score.toFixed(1)}</div>
              <div className={`text-[10px] font-bold ${
                p.performance_trend === "Improving" ? "text-emerald-400" :
                p.performance_trend === "Declining" ? "text-red-400" : "text-mutedtx"
              }`}>
                {p.performance_trend === "Improving" ? "↑" : p.performance_trend === "Declining" ? "↓" : "→"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
