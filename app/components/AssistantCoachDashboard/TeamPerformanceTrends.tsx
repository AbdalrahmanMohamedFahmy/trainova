"use client";

import { useState } from "react";
import type { SeasonTrendsResponse, MatchAnalysisResponse } from "@/app/types/mpaTypes";

interface TeamPerformanceTrendsProps {
  trends: SeasonTrendsResponse;
  squad: MatchAnalysisResponse;
}

type Tab = "rating" | "goals" | "xg" | "evolution";

export default function TeamPerformanceTrends({ trends, squad }: TeamPerformanceTrendsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("rating");

  const tabs: { key: Tab; label: string }[] = [
    { key: "rating", label: "Team Rating" },
    { key: "goals", label: "Goals" },
    { key: "xg", label: "xG" },
    { key: "evolution", label: "Evolution" },
  ];

  const squadAvg = trends.summary.squad_avg_score;
  const matchCount = trends.score_evolution.match_weeks?.length ?? 5;
  const weeks = trends.score_evolution.match_weeks ?? [1, 2, 3, 4, 5];
  const teamScores = trends.score_evolution.squad_avg ?? [squadAvg * 0.9, squadAvg * 0.95, squadAvg, squadAvg * 1.05, squadAvg * 1.02];
  const maxScore = Math.max(...teamScores, 10);

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold text-primarytx">Team Performance Trends</div>
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-400"
                  : "text-mutedtx hover:text-primarytx hover:bg-secondarybg border border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-6 mb-4">
        <div>
          <div className="text-[11px] text-mutedtx">Season Avg</div>
          <div className="text-xl font-extrabold text-primarytx">{squadAvg.toFixed(1)}</div>
        </div>
        <div>
          <div className="text-[11px] text-mutedtx">Avg Pass Acc</div>
          <div className="text-xl font-extrabold text-primarytx">{trends.summary.avg_pass_accuracy.toFixed(1)}%</div>
        </div>
        <div>
          <div className="text-[11px] text-mutedtx">Total Goals</div>
          <div className="text-xl font-extrabold text-emerald-400">{trends.summary.total_goals_scored}</div>
        </div>
        <div>
          <div className="text-[11px] text-mutedtx">Matches</div>
          <div className="text-xl font-extrabold text-primarytx">{trends.summary.total_matches}</div>
        </div>
      </div>

      {/* SVG Trend Chart */}
      <div className="h-[140px]">
        <svg className="w-full h-full" viewBox="0 0 500 140" preserveAspectRatio="none">
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D084" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#00D084" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((r) => (
            <line key={r} x1="0" y1={140 * r} x2="500" y2={140 * r} stroke="#1e2a3a" strokeWidth="1" />
          ))}
          {weeks.length > 0 && (
            <>
              <path
                d={teamScores.map((s, i) => `${i === 0 ? "M" : "L"} ${(i / (teamScores.length - 1)) * 500} ${140 - (s / maxScore) * 120}`).join(" ") + ` L ${500} 140 L 0 140 Z`}
                fill="url(#trendGrad)"
              />
              <polyline
                points={teamScores.map((s, i) => `${(i / (teamScores.length - 1)) * 500},${140 - (s / maxScore) * 120}`).join(" ")}
                fill="none"
                stroke="#00D084"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {teamScores.map((s, i) => (
                <circle
                  key={i}
                  cx={(i / (teamScores.length - 1)) * 500}
                  cy={140 - (s / maxScore) * 120}
                  r={i === teamScores.length - 1 ? 5 : 3}
                  fill="#00D084"
                  stroke={i === teamScores.length - 1 ? "#0D1117" : undefined}
                  strokeWidth={i === teamScores.length - 1 ? 2 : 0}
                />
              ))}
            </>
          )}
        </svg>
      </div>
      <div className="flex justify-between text-[10px] text-mutedtx mt-1">
        {weeks.map((w) => <span key={w}>W{w}</span>)}
      </div>
    </div>
  );
}
