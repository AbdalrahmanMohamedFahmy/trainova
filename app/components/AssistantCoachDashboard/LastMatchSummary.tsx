"use client";

import type { TeamStats, MatchContext } from "@/app/types/mpaTypes";

interface LastMatchSummaryProps {
  matchContext: MatchContext;
  teamStats: TeamStats;
}

export default function LastMatchSummary({ matchContext, teamStats }: LastMatchSummaryProps) {
  const items = [
    { label: "Possession", value: `${teamStats.possession_pct.toFixed(1)}%` },
    { label: "Pass Accuracy", value: `${teamStats.pass_accuracy.toFixed(1)}%` },
    { label: "Total Shots", value: teamStats.total_shots, highlight: teamStats.total_shots > 15 },
    { label: "Shots on Target", value: teamStats.shots_on_target },
    { label: "Total xG", value: teamStats.total_xg.toFixed(2), highlight: teamStats.total_xg > 2 },
    { label: "Total Passes", value: `${teamStats.total_passes}` },
    { label: "Pressure Regains", value: `${teamStats.pressure_regains}` },
    { label: "Total Dribbles", value: `${teamStats.total_dribbles}` },
    { label: "Dribble Success", value: `${teamStats.dribble_success_pct.toFixed(1)}%` },
    { label: "Team VAEP", value: teamStats.team_vaep.toFixed(2) },
  ];

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">
        {matchContext.home_team} vs {matchContext.away_team} — Match Stats
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {items.map((item) => (
          <div key={item.label} className="p-2.5 rounded-lg bg-secondarybg border border-borderc/50 text-center">
            <div className={`text-base font-black ${item.highlight ? "text-emerald-400" : "text-primarytx"}`}>
              {item.value}
            </div>
            <div className="text-[10px] text-mutedtx mt-0.5">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
