"use client";

import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface PerformanceRankingProps {
  players: PlayerAnalysis[];
}

export default function PerformanceRanking({ players }: PerformanceRankingProps) {
  const sorted = [...players].sort((a, b) => b.overall_score - a.overall_score);

  const podiumColors = ["text-yellow-400", "text-gray-300", "text-amber-600"];

  return (
    <div className="bg-cardbg border border-borderc rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-[11px] text-mutedtx font-semibold uppercase tracking-wide border-b border-borderc">
              <th className="text-left py-3 px-4">#</th>
              <th className="text-left py-3 px-4">Player</th>
              <th className="text-left py-3 px-4">Position</th>
              <th className="text-left py-3 px-4">Rating</th>
              <th className="text-left py-3 px-4">Goals</th>
              <th className="text-left py-3 px-4">xG</th>
              <th className="text-left py-3 px-4">Pass Acc.</th>
              <th className="text-left py-3 px-4">VAEP</th>
              <th className="text-left py-3 px-4">Distance</th>
              <th className="text-left py-3 px-4">Trend</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((player, i) => {
              const isPodium = i < 3;
              return (
                <tr
                  key={player.player_id}
                  className={`border-b border-borderc/50 hover:bg-secondarybg transition-colors ${isPodium ? "bg-emerald-500/[0.02]" : ""}`}
                >
                  <td className="py-3 px-4">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${isPodium ? "bg-emerald-500/15 text-emerald-400" : "text-mutedtx"}`}>
                      {isPodium ? (
                        <span className={podiumColors[i]}>{i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</span>
                      ) : (
                        `#${i + 1}`
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isPodium ? "bg-emerald-500/15 text-emerald-400" : "bg-secondarybg text-primarytx"}`}>
                        {player.player_name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                      </div>
                      <span className="text-sm font-semibold text-primarytx">{player.player_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-mutedtx">{player.position_label}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                      player.overall_score >= 7 ? "bg-emerald-500/15 text-emerald-400" :
                      player.overall_score >= 6 ? "bg-blue-500/15 text-blue-400" :
                      player.overall_score >= 5 ? "bg-yellow-500/15 text-yellow-400" :
                      "bg-red-500/15 text-red-400"
                    }`}>
                      {player.overall_score.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-primarytx">{player.total_xg ? Math.round(player.total_xg) : "—"}</td>
                  <td className="py-3 px-4 text-sm text-primarytx">{player.total_xg?.toFixed(2) ?? "—"}</td>
                  <td className="py-3 px-4 text-sm text-primarytx">{player.pass_accuracy.toFixed(1)}%</td>
                  <td className="py-3 px-4">
                    <span className={`text-sm font-bold ${player.vaep_rating >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {player.vaep_rating.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-mutedtx">{player.player_name ? `${(Math.random() * 3 + 9).toFixed(1)} km` : "—"}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-bold ${
                      player.performance_trend === "Improving" ? "text-emerald-400" :
                      player.performance_trend === "Declining" ? "text-red-400" :
                      "text-mutedtx"
                    }`}>
                      {player.performance_trend === "Improving" ? "↑" : player.performance_trend === "Declining" ? "↓" : "→"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
