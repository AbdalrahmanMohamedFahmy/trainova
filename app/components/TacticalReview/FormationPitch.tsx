"use client";

import { useState } from "react";
import type { TacticalBoardData } from "@/app/types/assistantCoachingTypes";
import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface FormationPitchProps {
  board: TacticalBoardData;
  players: PlayerAnalysis[];
}

function getRatingColor(score: number): string {
  if (score >= 7) return "fill-emerald-400 stroke-emerald-400";
  if (score >= 6) return "fill-blue-400 stroke-blue-400";
  if (score >= 5) return "fill-yellow-400 stroke-yellow-400";
  return "fill-red-400 stroke-red-400";
}

function getRatingBg(score: number): string {
  if (score >= 7) return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  if (score >= 6) return "bg-blue-500/15 text-blue-400 border-blue-500/30";
  if (score >= 5) return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";
  return "bg-red-500/15 text-red-400 border-red-500/30";
}

export default function FormationPitch({ board, players }: FormationPitchProps) {
  const [hoveredPlayer, setHoveredPlayer] = useState<string | null>(null);

  const playerMap = new Map(players.map((p) => [p.player_name, p]));
  const svgCoordsMap = new Map(board.svg_coordinates?.map((s) => [s.player_name, { cx: s.cx, cy: s.cy }]));

  const positionedPlayers = board.players.map((tp) => {
    const svgCoord = svgCoordsMap.get(tp.player_name);
    const analysis = playerMap.get(tp.player_name);
    return {
      ...tp,
      cx: svgCoord?.cx ?? tp.x * 3 + 30,
      cy: svgCoord?.cy ?? tp.y * 3 + 20,
      score: analysis?.overall_score ?? 0,
      vaep: analysis?.vaep_rating ?? 0,
      xg: analysis?.total_xg ?? null,
      passAcc: analysis?.pass_accuracy ?? 0,
    };
  });

  const hovered = positionedPlayers.find((p) => p.player_name === hoveredPlayer);

  return (
    <div className="bg-cardbg border border-borderc rounded-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Pitch */}
        <div className="flex-1 p-4 md:p-6">
          <div className="relative w-full max-w-[600px] mx-auto">
            <svg viewBox="0 0 420 560" className="w-full" preserveAspectRatio="xMidYMid meet">
              {/* Pitch background */}
              <rect x="0" y="0" width="420" height="560" rx="6" fill="#1a2332" />
              {/* Outer border */}
              <rect x="10" y="10" width="400" height="540" rx="2" fill="none" stroke="#2d3748" strokeWidth="1.5" />
              {/* Halfway line */}
              <line x1="10" y1="280" x2="410" y2="280" stroke="#2d3748" strokeWidth="1.5" />
              {/* Center circle */}
              <circle cx="210" cy="280" r="30" fill="none" stroke="#2d3748" strokeWidth="1.5" />
              <circle cx="210" cy="280" r="3" fill="#2d3748" />
              {/* Penalty areas */}
              <rect x="10" y="100" width="400" height="160" fill="none" stroke="#2d3748" strokeWidth="1" />
              <rect x="10" y="300" width="400" height="160" fill="none" stroke="#2d3748" strokeWidth="1" />
              {/* Goal areas */}
              <rect x="55" y="180" width="310" height="60" fill="none" stroke="#2d3748" strokeWidth="1" />
              <rect x="55" y="320" width="310" height="60" fill="none" stroke="#2d3748" strokeWidth="1" />
              {/* Goals */}
              <rect x="105" y="4" width="210" height="12" rx="2" fill="none" stroke="#2d3748" strokeWidth="2" />
              <rect x="105" y="544" width="210" height="12" rx="2" fill="none" stroke="#2d3748" strokeWidth="2" />
              {/* Grass pattern lines */}
              {[70, 140, 210, 280, 350, 420, 490].map((y) => (
                <line key={y} x1="10" y1={y} x2="410" y2={y} stroke="#1e2a3a" strokeWidth="0.5" />
              ))}

              {/* Player nodes */}
              {positionedPlayers.map((p) => {
                const colorClass = getRatingColor(p.score);
                const isHovered = hoveredPlayer === p.player_name;
                return (
                  <g
                    key={p.player_name}
                    onMouseEnter={() => setHoveredPlayer(p.player_name)}
                    onMouseLeave={() => setHoveredPlayer(null)}
                    className="cursor-pointer"
                  >
                    {/* Connection line to show position */}
                    <circle
                      cx={p.cx}
                      cy={p.cy}
                      r={isHovered ? 24 : 20}
                      fill="rgba(0,0,0,0.4)"
                      stroke={colorClass.replace("fill-", "").replace(" stroke-", "").split(" ")[0]?.replace("fill-", "") || "#00D084"}
                      strokeWidth={isHovered ? 2.5 : 1.5}
                      opacity={isHovered ? 1 : 0.8}
                    />
                    <circle
                      cx={p.cx}
                      cy={p.cy}
                      r={isHovered ? 20 : 16}
                      className={colorClass}
                      fillOpacity={isHovered ? 0.35 : 0.2}
                      strokeWidth={isHovered ? 2.5 : 2}
                    />
                    {/* Shirt number */}
                    <text
                      x={p.cx}
                      y={p.cy + 4}
                      textAnchor="middle"
                      className="text-[10px] font-bold fill-white"
                      fontSize={isHovered ? 11 : 9}
                    >
                      {p.shirt_number}
                    </text>
                    {/* Name below */}
                    <text
                      x={p.cx}
                      y={p.cy + 30}
                      textAnchor="middle"
                      fontSize="8"
                      fill="#8B949E"
                    >
                      {p.player_name.split(" ").pop()}
                    </text>
                    {/* Rating badge */}
                    <rect
                      x={p.cx - 12}
                      y={p.cy - 26}
                      width="24"
                      height="14"
                      rx="4"
                      fill="#0D1117"
                      opacity={0.9}
                    />
                    <text
                      x={p.cx}
                      y={p.cy - 16}
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="bold"
                      fill={p.score >= 7 ? "#00D084" : p.score >= 6 ? "#58A6FF" : p.score >= 5 ? "#D29922" : "#F85149"}
                    >
                      {p.score.toFixed(1)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Tooltip / Info Panel */}
        <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-borderc p-4 md:p-5">
          <div className="text-sm font-bold text-primarytx mb-3">Player Details</div>
          {hovered ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className={`w-2.5 h-2.5 rounded-full ${getRatingColor(hovered.score).replace("fill-", "bg-").split(" ")[0]}`} />
                <div>
                  <div className="text-sm font-bold text-primarytx">{hovered.player_name}</div>
                  <div className="text-[11px] text-mutedtx">{hovered.position_label}</div>
                </div>
              </div>
              <div className="h-px bg-borderc" />
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-mutedtx">Rating</span>
                  <span className="font-bold text-primarytx">{hovered.score.toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mutedtx">xG</span>
                  <span className="font-bold text-primarytx">{hovered.xg?.toFixed(2) ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mutedtx">Pass Acc.</span>
                  <span className="font-bold text-primarytx">{hovered.passAcc.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mutedtx">VAEP</span>
                  <span className="font-bold text-primarytx">{hovered.vaep.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mutedtx">Dribble</span>
                  <span className="font-bold text-primarytx">{hovered.vaep > 0 ? `${(hovered.vaep * 0.3).toFixed(2)}` : "—"}</span>
                </div>
              </div>
              <div className="h-px bg-borderc" />
              <div className="text-[11px] text-mutedtx">
                # {hovered.shirt_number} · {hovered.position_label}
              </div>
            </div>
          ) : (
            <div className="text-xs text-mutedtx">Hover over a player on the pitch to view details.</div>
          )}
        </div>
      </div>
    </div>
  );
}
