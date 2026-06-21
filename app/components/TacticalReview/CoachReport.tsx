"use client";

import type { MatchAnalysisResponse } from "@/app/types/mpaTypes";

interface CoachReportProps {
  data: MatchAnalysisResponse;
}

export default function CoachReport({ data }: CoachReportProps) {
  const { players, team_stats, insights } = data;

  const winners = [...players].filter((p) => p.vaep_rating > 0).sort((a, b) => b.vaep_rating - a.vaep_rating);
  const strugglers = [...players].filter((p) => p.vaep_rating < 0).sort((a, b) => a.vaep_rating - b.vaep_rating);
  const topPassers = [...players].sort((a, b) => b.pass_accuracy - a.pass_accuracy);

  const worked: string[] = [];
  const improvements: string[] = [];

  if (team_stats.pass_accuracy > 80) worked.push("High passing accuracy maintained throughout the match.");
  if (team_stats.total_pressures > 100) worked.push("Effective pressing structure — high pressure regains.");
  if (team_stats.possession_pct > 55) worked.push("Controlled possession with structured build-up play.");
  if (insights.top_performer) worked.push(`${insights.top_performer.player_name} delivered a standout performance (${insights.top_performer.score.toFixed(1)}).`);
  if (winners.length > 0) worked.push(`Positive VAEP contributions from ${winners.length} players.`);

  if (team_stats.pass_accuracy < 75) improvements.push("Pass accuracy below threshold — improve circulation under pressure.");
  if (team_stats.total_pressures < 80) improvements.push("Increase pressing intensity — regain possession higher up the pitch.");
  if (strugglers.length > 0) improvements.push(`${strugglers[0]?.player_name ?? "Some players"} recorded negative VAEP — review positioning and decision-making.`);
  if (team_stats.shots_on_target / Math.max(team_stats.total_shots, 1) < 0.35) improvements.push("Shot conversion efficiency needs improvement — focus on quality over quantity.");
  if (!worked.length && !improvements.length) {
    worked.push("Match data under review — detailed analysis pending.");
    improvements.push("Awaiting additional data for improvement areas.");
  }

  const tacticalAdvantage = team_stats.possession_pct > 55
    ? "Controlled possession and structured build-up limited opponent transitions."
    : "Effective transition play created scoring opportunities despite lower possession.";

  const tacticalRisk = team_stats.total_pressures > 100
    ? "High pressing line may leave space behind against faster opponents."
    : "Lower pressing volume allowed opponent to build from the back comfortably.";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* What Worked */}
      <div className="bg-cardbg border border-borderc rounded-xl p-5 border-l-[3px] border-l-emerald-400">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">✅</span>
          <div className="text-sm font-bold text-primarytx">What Worked</div>
        </div>
        <ul className="space-y-2">
          {worked.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-primarytx">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Needs Improvement */}
      <div className="bg-cardbg border border-borderc rounded-xl p-5 border-l-[3px] border-l-yellow-400">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">⚠️</span>
          <div className="text-sm font-bold text-primarytx">Needs Improvement</div>
        </div>
        <ul className="space-y-2">
          {improvements.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-primarytx">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Tactical Advantage */}
      <div className="bg-cardbg border border-borderc rounded-xl p-5 border-l-[3px] border-l-blue-400">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">💪</span>
          <div className="text-sm font-bold text-primarytx">Key Tactical Advantage</div>
        </div>
        <p className="text-xs text-primarytx leading-relaxed">{tacticalAdvantage}</p>
      </div>

      {/* Tactical Risk */}
      <div className="bg-cardbg border border-borderc rounded-xl p-5 border-l-[3px] border-l-red-400">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">⚠️</span>
          <div className="text-sm font-bold text-primarytx">Key Tactical Risk</div>
        </div>
        <p className="text-xs text-primarytx leading-relaxed">{tacticalRisk}</p>
      </div>
    </div>
  );
}
