"use client";

import type { MatchAnalysisResponse } from "@/app/types/mpaTypes";

interface TacticalSummaryProps {
  data: MatchAnalysisResponse;
}

export default function TacticalSummary({ data }: TacticalSummaryProps) {
  const { team_stats, insights, players } = data;

  const topScorer = [...players].sort((a, b) => (b.total_xg ?? 0) - (a.total_xg ?? 0))[0];
  const topPresser = [...players].sort((a, b) => b.scores.pressing - a.scores.pressing)[0];
  const topPasser = [...players].sort((a, b) => b.pass_accuracy - a.pass_accuracy)[0];
  const topVaep = [...players].sort((a, b) => b.vaep_rating - a.vaep_rating)[0];

  const cards = [
    {
      icon: "⚡",
      title: "Attacking Pattern",
      body: `${data.match_context.home_team} generated ${team_stats.total_xg.toFixed(2)} xG from ${team_stats.total_shots} shots (${team_stats.shots_on_target} on target).`,
      highlight: topScorer?.player_name ? `${topScorer.player_name} led with ${topScorer.total_xg?.toFixed(2) ?? "—"} xG.` : null,
      color: "border-l-emerald-400",
    },
    {
      icon: "🛡",
      title: "Defensive Shape",
      body: `${team_stats.total_pressures} pressures executed with ${team_stats.pressure_regains} regains.`,
      highlight: topPresser?.player_name ? `${topPresser.player_name} led the press (${topPresser.scores.pressing.toFixed(0)} pressing score).` : null,
      color: "border-l-blue-400",
    },
    {
      icon: "↔",
      title: "Build-Up Play",
      body: `${team_stats.total_passes.toLocaleString()} completed passes at ${team_stats.pass_accuracy.toFixed(1)}% accuracy. ${team_stats.possession_pct.toFixed(1)}% possession.`,
      highlight: topPasser?.player_name ? `${topPasser.player_name} most accurate (${topPasser.pass_accuracy.toFixed(1)}%).` : null,
      color: "border-l-purple-400",
    },
    {
      icon: "🔴",
      title: "Key Performers",
      body: `${insights.top_performer.player_name} was the top performer (${insights.top_performer.score.toFixed(1)}).`,
      highlight: topVaep?.player_name ? `${topVaep.player_name} highest VAEP (${topVaep.vaep_rating.toFixed(2)}).` : null,
      color: "border-l-yellow-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`bg-cardbg border border-borderc rounded-xl p-4 border-l-[3px] ${card.color}`}
        >
          <div className="flex items-start gap-3">
            <span className="text-lg shrink-0 mt-0.5">{card.icon}</span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-primarytx mb-1">{card.title}</div>
              <p className="text-xs text-mutedtx leading-relaxed">{card.body}</p>
              {card.highlight && (
                <p className="text-xs text-primarytx mt-1.5 font-medium">{card.highlight}</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
