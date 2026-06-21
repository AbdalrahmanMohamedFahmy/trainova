"use client";

import { useMemo } from "react";
import type { TacticalBoardData } from "@/app/types/assistantCoachingTypes";

interface PassNetworkProps {
  board: TacticalBoardData;
}

export default function PassNetwork({ board }: PassNetworkProps) {
  const svgCoordsMap = new Map(board.svg_coordinates?.map((s) => [s.player_name, { cx: s.cx, cy: s.cy }]));

  const maxCount = Math.max(...board.pass_network.map((e) => e.count), 1);

  const { strongestLink, mostConnected, buildUpHub, progressionHub } = useMemo(() => {
    const linkCounts = new Map<string, number>();
    const playerConnections = new Map<string, number>();

    for (const edge of board.pass_network) {
      playerConnections.set(edge.source, (playerConnections.get(edge.source) ?? 0) + edge.count);
      playerConnections.set(edge.target, (playerConnections.get(edge.target) ?? 0) + edge.count);
    }

    const strongest = [...board.pass_network].sort((a, b) => b.count - a.count)[0];
    const mostConn = [...playerConnections.entries()].sort((a, b) => b[1] - a[1])[0];

    return {
      strongestLink: strongest ? `${strongest.source} → ${strongest.target}` : "—",
      mostConnected: mostConn?.[0] ?? "—",
      buildUpHub: board.players.find((p) => p.position_label === "DF")?.player_name ?? "—",
      progressionHub: board.players.find((p) => p.position_label === "MF")?.player_name ?? "—",
    };
  }, [board]);

  return (
    <div className="bg-cardbg border border-borderc rounded-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Network visualization */}
        <div className="flex-1 p-4 md:p-6">
          <svg viewBox="0 0 420 420" className="w-full max-w-[420px] mx-auto">
            {/* Background */}
            <rect x="0" y="0" width="420" height="420" rx="6" fill="#1a2332" />

            {/* Draw edges */}
            {board.pass_network.map((edge) => {
              const src = svgCoordsMap.get(edge.source);
              const tgt = svgCoordsMap.get(edge.target);
              if (!src || !tgt) return null;
              const thickness = Math.max(1, (edge.count / maxCount) * 6);
              const opacity = Math.max(0.15, edge.count / maxCount);
              return (
                <line
                  key={`${edge.source}-${edge.target}`}
                  x1={src.cx * 0.9 + 20}
                  y1={src.cy * 0.6 + 30}
                  x2={tgt.cx * 0.9 + 20}
                  y2={tgt.cy * 0.6 + 30}
                  stroke="#00D084"
                  strokeWidth={thickness}
                  opacity={opacity}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Player nodes */}
            {board.players.map((p) => {
              const coord = svgCoordsMap.get(p.player_name);
              if (!coord) return null;
              const cx = coord.cx * 0.9 + 20;
              const cy = coord.cy * 0.6 + 30;
              return (
                <g key={p.player_name}>
                  <circle cx={cx} cy={cy} r="14" fill="rgba(0,208,132,0.15)" stroke="#00D084" strokeWidth="1.5" />
                  <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#00D084">
                    {p.shirt_number}
                  </text>
                  <text x={cx} y={cy + 22} textAnchor="middle" fontSize="7" fill="#8B949E">
                    {p.player_name.split(" ").pop()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Insights panel */}
        <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-borderc p-4 md:p-5">
          <div className="text-sm font-bold text-primarytx mb-4">Network Insights</div>
          <div className="space-y-3.5">
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-0.5">Most Connected</div>
              <div className="text-sm font-bold text-emerald-400">{mostConnected}</div>
            </div>
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-0.5">Strongest Connection</div>
              <div className="text-sm font-bold text-blue-400">{strongestLink}</div>
              <div className="text-[10px] text-mutedtx mt-0.5">
                {board.pass_network.sort((a, b) => b.count - a.count)[0]?.count ?? 0} passes
              </div>
            </div>
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-0.5">Build-Up Hub</div>
              <div className="text-sm font-bold text-purple-400">{buildUpHub}</div>
            </div>
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-0.5">Progression Hub</div>
              <div className="text-sm font-bold text-yellow-400">{progressionHub}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
