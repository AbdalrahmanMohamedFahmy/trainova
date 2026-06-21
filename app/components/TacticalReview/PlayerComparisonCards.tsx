"use client";

import type { PlayerAnalysis, PlayerScores } from "@/app/types/mpaTypes";

interface PlayerComparisonCardsProps {
  players: PlayerAnalysis[];
}

interface TopPlayer {
  player: PlayerAnalysis;
  label: string;
  reason: string;
  color: string;
}

export default function PlayerComparisonCards({ players }: PlayerComparisonCardsProps) {
  const attackers = players.filter((p) => p.position_group === "Attacker");
  const midfielders = players.filter((p) => p.position_group === "Midfielder");
  const defenders = players.filter((p) => p.position_group === "Defender");

  const bestAttacker = attackers.sort((a, b) => b.overall_score - a.overall_score)[0];
  const bestMidfielder = midfielders.sort((a, b) => b.overall_score - a.overall_score)[0];
  const bestDefender = defenders.sort((a, b) => b.overall_score - a.overall_score)[0];

  const topPlayers: TopPlayer[] = [
    ...(bestAttacker ? [{
      player: bestAttacker,
      label: "Best Attacker",
      reason: `Rating ${bestAttacker.overall_score.toFixed(1)} · ${bestAttacker.total_xg ? `${bestAttacker.total_xg.toFixed(2)} xG` : "—"}`,
      color: "emerald",
    }] : []),
    ...(bestMidfielder ? [{
      player: bestMidfielder,
      label: "Best Midfielder",
      reason: `Rating ${bestMidfielder.overall_score.toFixed(1)} · ${bestMidfielder.pass_accuracy.toFixed(1)}% pass acc.`,
      color: "blue",
    }] : []),
    ...(bestDefender ? [{
      player: bestDefender,
      label: "Best Defender",
      reason: `Rating ${bestDefender.overall_score.toFixed(1)} · Press ${bestDefender.scores.pressing.toFixed(0)}`,
      color: "purple",
    }] : []),
  ];

  if (topPlayers.length === 0) return null;

  const radarSize = 80;
  const radarCenter = radarSize / 2;
  const radarRadius = 30;
  const dimensions = ["passing", "shooting", "positioning", "pressing", "movement"];

  function getRadarPoints(scores: PlayerScores) {
    return dimensions
      .map((dim, i) => {
        const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
        const val = Math.min((scores[dim as keyof PlayerScores] ?? 50) / 100, 1);
        return {
          x: radarCenter + radarRadius * val * Math.cos(angle),
          y: radarCenter + radarRadius * val * Math.sin(angle),
        };
      });
  }

  function radarPath(scores: PlayerScores) {
    const pts = getRadarPoints(scores);
    return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {topPlayers.map((tp) => {
        const colorVal = tp.color === "emerald" ? "#00D084" : tp.color === "blue" ? "#58A6FF" : "#BC8CFF";
        return (
          <div key={tp.player.player_id} className="bg-cardbg border border-borderc rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-mutedtx mb-1">{tp.label}</div>
                <div className="text-base font-bold text-primarytx">{tp.player.player_name}</div>
                <div className="text-xs text-mutedtx mt-0.5">{tp.reason}</div>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold text-${tp.color}-400 bg-${tp.color}-500/15 border border-${tp.color}-500/30`}>
                {tp.player.player_name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Mini radar */}
              <svg width={radarSize} height={radarSize} viewBox={`0 0 ${radarSize} ${radarSize}`} className="shrink-0">
                {/* Grid rings */}
                {[0.25, 0.5, 0.75, 1].map((r) =>
                  <polygon
                    key={r}
                    points={dimensions.map((_, i) => {
                      const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
                      return `${radarCenter + radarRadius * r * Math.cos(angle)},${radarCenter + radarRadius * r * Math.sin(angle)}`;
                    }).join(" ")}
                    fill="none"
                    stroke="#2d3748"
                    strokeWidth="0.5"
                  />
                )}
                {/* Axis lines */}
                {dimensions.map((_, i) => {
                  const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
                  return (
                    <line
                      key={i}
                      x1={radarCenter}
                      y1={radarCenter}
                      x2={radarCenter + radarRadius * Math.cos(angle)}
                      y2={radarCenter + radarRadius * Math.sin(angle)}
                      stroke="#2d3748"
                      strokeWidth="0.5"
                    />
                  );
                })}
                {/* Data polygon */}
                <path d={radarPath(tp.player.scores)} fill={colorVal} fillOpacity="0.15" stroke={colorVal} strokeWidth="1.5" />
              </svg>
              {/* Quick stats */}
              <div className="flex-1 space-y-1 text-[11px]">
                <div className="flex justify-between"><span className="text-mutedtx">Rating</span><span className="font-bold text-primarytx">{tp.player.overall_score.toFixed(1)}</span></div>
                <div className="flex justify-between"><span className="text-mutedtx">VAEP</span><span className="font-bold" style={{ color: tp.player.vaep_rating >= 0 ? "#00D084" : "#F85149" }}>{tp.player.vaep_rating.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-mutedtx">Pass Acc.</span><span className="font-bold text-primarytx">{tp.player.pass_accuracy.toFixed(1)}%</span></div>
                <div className="flex justify-between"><span className="text-mutedtx">Trend</span><span className={`font-bold ${tp.player.performance_trend === "Improving" ? "text-emerald-400" : tp.player.performance_trend === "Declining" ? "text-red-400" : "text-mutedtx"}`}>{tp.player.performance_trend}</span></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
