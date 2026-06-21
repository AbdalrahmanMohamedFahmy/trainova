"use client";

import type { MatchAnalysisResponse } from "@/app/types/mpaTypes";

interface TacticalInsightsProps {
  data: MatchAnalysisResponse;
}

export default function TacticalInsights({ data }: TacticalInsightsProps) {
  const { players, team_stats } = data;

  const topXg = [...players].filter((p) => p.total_xg != null).sort((a, b) => (b.total_xg ?? 0) - (a.total_xg ?? 0));
  const topVaep = [...players].sort((a, b) => b.vaep_rating - a.vaep_rating);
  const topPassAcc = [...players].sort((a, b) => b.pass_accuracy - a.pass_accuracy);
  const topPress = [...players].sort((a, b) => b.scores.pressing - a.scores.pressing);
  const topDribble = [...players].sort((a, b) => (b.dribble_success_rate ?? 0) - (a.dribble_success_rate ?? 0));

  const insightsList: { icon: string; text: string; critical?: boolean }[] = [];

  if (topXg[0]) insightsList.push({ icon: "🎯", text: `${topXg[0].player_name} generated the highest xG (${topXg[0].total_xg?.toFixed(2)})`, critical: topXg[0].total_xg != null && topXg[0].total_xg! > 0.5 });
  if (topVaep[0]) insightsList.push({ icon: "💡", text: `${topVaep[0].player_name} recorded the highest VAEP rating (${topVaep[0].vaep_rating.toFixed(2)})`, critical: topVaep[0].vaep_rating > 0.3 });
  if (topPassAcc[0]) insightsList.push({ icon: "🎯", text: `${topPassAcc[0].player_name} completed passes at ${topPassAcc[0].pass_accuracy.toFixed(1)}% accuracy` });
  if (topPress[0]) insightsList.push({ icon: "⚔️", text: `${topPress[0].player_name} led the pressing intensity (${topPress[0].scores.pressing.toFixed(0)})` });
  if (topDribble[0]) insightsList.push({ icon: "🏃", text: `${topDribble[0].player_name} was the most successful dribbler (${(topDribble[0].dribble_success_rate ?? 0).toFixed(0)}% success)` });
  if (team_stats.total_pressures > 100) insightsList.push({ icon: "🛡", text: `${data.match_context.home_team} pressed aggressively after possession loss (${team_stats.total_pressures} pressures)`, critical: true });
  if (team_stats.possession_pct > 55) insightsList.push({ icon: "🔄", text: `${team_stats.possession_pct.toFixed(1)}% possession — controlled build-up play with patient circulation` });
  if (team_stats.total_passes > 500) insightsList.push({ icon: "↔", text: `${team_stats.total_passes.toLocaleString()} passes — high volume distribution through midfield` });
  if (team_stats.pass_accuracy > 85) insightsList.push({ icon: "📐", text: `Exceptional passing accuracy (${team_stats.pass_accuracy.toFixed(1)}%) — structured positional play` });
  if (team_stats.shots_on_target / team_stats.total_shots > 0.4 && team_stats.total_shots > 0) insightsList.push({
    icon: "⚡", text: `${(team_stats.shots_on_target / team_stats.total_shots * 100).toFixed(0)}% shots on target — clinical finishing efficiency`
  });

  if (insightsList.length === 0) return null;

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">⚽ Tactical Intelligence</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {insightsList.slice(0, 10).map((insight, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 p-3 rounded-lg ${insight.critical ? "bg-emerald-500/5 border border-emerald-500/15" : "bg-secondarybg border border-borderc/50"}`}
          >
            <span className="text-sm shrink-0 mt-0.5">{insight.icon}</span>
            <p className="text-xs text-primarytx leading-relaxed">{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
