"use client";

import type { TacticalBoardData } from "@/app/types/assistantCoachingTypes";
import type { TeamStats } from "@/app/types/mpaTypes";

interface HeatmapAnalysisProps {
  board: TacticalBoardData;
  stats: TeamStats;
}

export default function HeatmapAnalysis({ board, stats }: HeatmapAnalysisProps) {
  const grid = board.heatmap_grid ?? [];

  const maxVal = Math.max(...grid.flat(), 1);

  const avgLeft = grid.length > 0 ? grid.map((row) => row.slice(0, Math.floor(row.length / 2)).reduce((a, b) => a + b, 0) / (row.length / 2)).reduce((a, b) => a + b, 0) / grid.length : 0;
  const avgRight = grid.length > 0 ? grid.map((row) => row.slice(Math.floor(row.length / 2)).reduce((a, b) => a + b, 0) / (row.length / 2)).reduce((a, b) => a + b, 0) / grid.length : 0;
  const avgTop = grid.length > 0 ? grid.slice(0, Math.floor(grid.length / 2)).flat().reduce((a, b) => a + b, 0) / (grid.length / 2 * (grid[0]?.length || 1)) : 0;
  const avgBottom = grid.length > 0 ? grid.slice(Math.floor(grid.length / 2)).flat().reduce((a, b) => a + b, 0) / (grid.length / 2 * (grid[0]?.length || 1)) : 0;

  const dominantSide = avgLeft > avgRight * 1.15 ? "left" : avgRight > avgLeft * 1.15 ? "right" : "balanced";
  const dominantZone = avgTop > avgBottom * 1.2 ? "final third" : avgBottom > avgTop * 1.2 ? "defensive half" : "midfield";

  const interpretations: string[] = [];
  if (dominantSide === "left") interpretations.push("occupied the left half-space aggressively");
  else if (dominantSide === "right") interpretations.push("focused attacks through the right flank");
  else interpretations.push("balanced distribution across both flanks");

  if (dominantZone === "final third") interpretations.push("created overloads in advanced wide zones");
  else if (dominantZone === "defensive half") interpretations.push("controlled possession in deeper areas");
  else interpretations.push("maintained central midfield control");

  if (stats.total_pressures > 100) interpretations.push("high pressing intensity after possession loss");
  else interpretations.push("moderate defensive pressing structure");

  const cellW = grid[0]?.length ? Math.floor(200 / grid[0].length) : 10;
  const cellH = grid.length ? Math.floor(300 / grid.length) : 10;

  return (
    <div className="bg-cardbg border border-borderc rounded-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Heatmap */}
        <div className="flex-1 p-4 md:p-6 flex justify-center">
          <svg viewBox="0 0 240 340" width="240" className="shrink-0">
            {/* Pitch outline */}
            <rect x="5" y="5" width="230" height="330" rx="4" fill="#1a2332" stroke="#2d3748" strokeWidth="1.5" />
            <line x1="5" y1="170" x2="235" y2="170" stroke="#2d3748" strokeWidth="1" />
            <circle cx="120" cy="170" r="28" fill="none" stroke="#2d3748" strokeWidth="1" />
            <circle cx="120" cy="170" r="2" fill="#2d3748" />
            <rect x="5" y="95" width="55" height="150" fill="none" stroke="#2d3748" strokeWidth="1" />
            <rect x="180" y="95" width="55" height="150" fill="none" stroke="#2d3748" strokeWidth="1" />

            {/* Heatmap cells */}
            {grid.map((row, ri) =>
              row.map((val, ci) => {
                const intensity = val / maxVal;
                const r = Math.round(0 + intensity * 0);
                const g = Math.round(208 + (1 - intensity) * 47);
                const b = Math.round(132 + (1 - intensity) * 124);
                const opacity = 0.1 + intensity * 0.5;
                return (
                  <rect
                    key={`${ri}-${ci}`}
                    x={15 + ci * cellW}
                    y={15 + ri * cellH}
                    width={cellW}
                    height={cellH}
                    fill={`rgba(${r},${g},${b},${opacity})`}
                  />
                );
              })
            )}
          </svg>
        </div>

        {/* Interpretation card */}
        <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-borderc p-4 md:p-5">
          <div className="text-sm font-bold text-primarytx mb-3">Tactical Interpretation</div>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-1">Field Occupation</div>
              <p className="text-xs text-primarytx leading-relaxed">
                {`The team ${interpretations.slice(0, 2).join(" and ")}.`}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-1">Pressing Intensity</div>
              <p className="text-xs text-primarytx leading-relaxed">
                {interpretations[2]}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
              <div className="text-[11px] text-mutedtx mb-1">Key Insight</div>
              <p className="text-xs text-primarytx leading-relaxed">
                {stats.possession_pct > 55
                  ? "High possession control allowed sustained pressure in the final third."
                  : "Transition-based approach with quick attacks through central channels."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
