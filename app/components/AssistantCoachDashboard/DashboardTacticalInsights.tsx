"use client";

import type { MatchAnalysisResponse } from "@/app/types/mpaTypes";

interface DashboardTacticalInsightsProps {
  squad: MatchAnalysisResponse;
  fatigueConcerns: string[];
}

export default function DashboardTacticalInsights({ squad, fatigueConcerns }: DashboardTacticalInsightsProps) {
  const { players, team_stats, insights } = squad;

  const topXg = [...players].filter((p) => p.total_xg != null).sort((a, b) => (b.total_xg ?? 0) - (a.total_xg ?? 0));
  const topPassAcc = [...players].sort((a, b) => b.pass_accuracy - a.pass_accuracy);
  const topPress = [...players].sort((a, b) => b.scores.pressing - a.scores.pressing);
  const topVaep = [...players].sort((a, b) => b.vaep_rating - a.vaep_rating);

  const insightsList: { icon: string; text: string }[] = [];

  if (topXg[0]) insightsList.push({ icon: "🎯", text: `${topXg[0].player_name} leads xG (${topXg[0].total_xg?.toFixed(2)})` });
  if (topPassAcc[0]) insightsList.push({ icon: "🎯", text: `${topPassAcc[0].player_name} most accurate passer (${topPassAcc[0].pass_accuracy.toFixed(1)}%)` });
  if (topPress[0]) insightsList.push({ icon: "⚔️", text: `${topPress[0].player_name} leads pressing (${topPress[0].scores.pressing.toFixed(0)} score)` });
  if (topVaep[0]) insightsList.push({ icon: "💡", text: `${topVaep[0].player_name} highest VAEP (${topVaep[0].vaep_rating.toFixed(2)})` });
  if (team_stats.total_pressures > 100) insightsList.push({ icon: "🛡", text: `High pressing intensity (${team_stats.total_pressures} pressures)` });
  if (team_stats.possession_pct > 55) insightsList.push({ icon: "🔄", text: `${team_stats.possession_pct.toFixed(1)}% possession — controlled build-up` });
  if (team_stats.pass_accuracy > 83) insightsList.push({ icon: "📐", text: `Exceptional passing accuracy (${team_stats.pass_accuracy.toFixed(1)}%)` });
  if (fatigueConcerns.length > 0) insightsList.push({ icon: "⚠️", text: `${fatigueConcerns.length} player(s) flagged for fatigue` });
  if (insights.below_baseline_count > 0) insightsList.push({ icon: "📉", text: `${insights.below_baseline_count} player(s) below baseline performance` });
  if (insights.most_improved) insightsList.push({ icon: "📈", text: `${insights.most_improved.player_name} most improved (Δ${insights.most_improved.delta.toFixed(2)})` });

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">⚽ Tactical Intelligence</div>
      {insightsList.length === 0 ? (
        <div className="text-xs text-mutedtx">No insights available for this match.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {insightsList.map((insight, i) => (
            <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-secondarybg border border-borderc/50">
              <span className="text-sm shrink-0 mt-0.5">{insight.icon}</span>
              <p className="text-xs text-primarytx leading-relaxed">{insight.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
