"use client";

import { useMemo } from "react";
import {
  getActiveStatuses,
  StatusLabels,
  PositionLabels,
} from "@/features/candidate/candidates";
import type { Candidate } from "@/features/candidate/candidates";
import type { SeasonStatistic } from "@/features/candidate/seasonStatistics";

interface Props {
  activeCandidate: Candidate | null; // ⬅️ جاي من useActiveCandidate
  candidates: Candidate[]; // ⬅️ جاي من useActiveCandidate (نفس الـ list، مش fetch تاني)
  seasonStats: SeasonStatistic[]; // ⬅️ جاي من useCandidateSeasonStatistics
}

export default function TimelineSidebar({
  activeCandidate,
  candidates,
  seasonStats,
}: Props) {
  // تجميع كل سجلات المواسم بتاعة اللاعب المختار في إحصائية واحدة إجمالية
  const aggregatedStats = useMemo(() => {
    if (seasonStats.length === 0) return null;

    const totals = seasonStats.reduce(
      (acc, s) => ({
        goals: acc.goals + s.goals,
        assists: acc.assists + s.assists,
        matches: acc.matches + s.matches,
        passAccuracySum: acc.passAccuracySum + s.passAccuracy,
        shotsPer90Sum: acc.shotsPer90Sum + s.shotsPer90,
        xgPer90Sum: acc.xgPer90Sum + s.xgPer90,
      }),
      { goals: 0, assists: 0, matches: 0, passAccuracySum: 0, shotsPer90Sum: 0, xgPer90Sum: 0 },
    );

    const count = seasonStats.length;
    return {
      goals: totals.goals,
      assists: totals.assists,
      matches: totals.matches,
      passAccuracy: Math.round(totals.passAccuracySum / count),
      shotsPer90: (totals.shotsPer90Sum / count).toFixed(2),
      xgPer90: (totals.xgPer90Sum / count).toFixed(2),
      seasonsCount: count,
    };
  }, [seasonStats]);

  const seasonSummary = aggregatedStats
    ? [
        { label: "Matches", value: aggregatedStats.matches },
        { label: "Goals", value: aggregatedStats.goals },
        { label: "Assists", value: aggregatedStats.assists },
        { label: "Pass Accuracy", value: `${aggregatedStats.passAccuracy}%` },
        { label: "Shots / 90", value: aggregatedStats.shotsPer90 },
        { label: "xG / 90", value: aggregatedStats.xgPer90 },
      ]
    : [];

  const topCandidates = useMemo(
    () => [...candidates].sort((a, b) => b.scoutRating - a.scoutRating).slice(0, 5),
    [candidates],
  );

  return (
    <div className="flex flex-col gap-5">
      {/* SEASON SUMMARY */}
      <div className="rounded-xl border border-gray-700 bg-gray-900 p-5">
        <div className="mb-3 text-sm font-semibold text-white">
          Season Summary
          {activeCandidate && (
            <span className="ml-1 font-normal text-gray-400">
              · {activeCandidate.fullName}
            </span>
          )}
        </div>

        {aggregatedStats ? (
          <div className="space-y-2.5">
            {seasonSummary.map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between text-[13px]"
              >
                <span className="text-gray-400">{s.label}</span>
                <span className="font-semibold text-white">{s.value}</span>
              </div>
            ))}
            <div className="pt-1 text-[11px] text-gray-500">
              عبر {aggregatedStats.seasonsCount} موسم/مواسم مسجلة
            </div>
          </div>
        ) : (
          <div className="text-[13px] text-gray-500">
            لا توجد إحصائيات مواسم مسجلة لهذا اللاعب
          </div>
        )}
      </div>

      {/* TOP CANDIDATES */}
      <div className="rounded-xl border border-gray-700 bg-gray-900 p-5">
        <div className="mb-3 text-sm font-semibold text-white">
          Top Candidates
        </div>

        <div className="space-y-3">
          {topCandidates.map((c) => {
            const activeStatuses = getActiveStatuses(c.status);
            const statusLabel =
              activeStatuses.length > 0
                ? activeStatuses.map((s) => StatusLabels[s]).join(", ")
                : "None";

            return (
              <div key={c.id} className="flex items-center gap-2.5">
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-white">
                    {c.fullName}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    {PositionLabels[c.position]} · {c.currentTeamName} · {statusLabel}
                  </div>
                </div>
                <div className="text-sm font-bold text-green-400">
                  {c.scoutRating}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}