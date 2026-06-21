"use client";

import { useMemo } from "react";
import { ALL_MONTHS, ALL_PLAYERS, getMonthLabel } from"../../../components/Scouting/Timeline/timeline-utils";
import type { Candidate } from "@/features/candidate/candidates";
import type { CandidateMatch } from "@/features/candidate/matches";

interface Props {
  activeCandidate: Candidate | null; // ⬅️ جاي من useActiveCandidate
  playerFilter: string;
  monthFilter: string;
  matchesList: CandidateMatch[]; // ⬅️ جاي من useCandidateMatches، مش بيتعمل fetch هنا
  matchesLoading: boolean;
}

export default function TimelineStats({
  activeCandidate,
  playerFilter,
  monthFilter,
  matchesList,
  matchesLoading,
}: Props) {
  const filteredMatches = useMemo(() => {
    if (monthFilter === ALL_MONTHS) return matchesList;
    return matchesList.filter((m) => getMonthLabel(m.matchDate) === monthFilter);
  }, [matchesList, monthFilter]);

  const totalMatches = filteredMatches.length;
  const totalGoals = filteredMatches.reduce((sum, m) => sum + m.goals, 0);
  const totalAssists = filteredMatches.reduce((sum, m) => sum + m.assists, 0);
  const bestRating =
    filteredMatches.length > 0
      ? Math.max(...filteredMatches.map((m) => m.rating))
      : 0;

  const stats = [
    { label: "Matches", value: totalMatches, color: "text-blue-400" },
    { label: "Goals", value: totalGoals, color: "text-green-400" },
    { label: "Assists", value: totalAssists, color: "text-purple-400" },
    { label: "Best Match Rating", value: bestRating.toFixed(1), color: "text-yellow-400" },
  ];

  return (
    <div className="mb-6">
      {activeCandidate && (
        <div className="mb-2 text-xs text-gray-400">
          إحصائيات: <span className="text-gray-200">{activeCandidate.fullName}</span>
          {playerFilter === ALL_PLAYERS && (
            <span className="ml-1 text-gray-500">(أعلى لاعب تقييم)</span>
          )}
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-gray-700 bg-gray-900 p-[18px]"
          >
            <div className={`text-[28px] font-bold leading-none ${s.color}`}>
              {matchesLoading ? "…" : s.value}
            </div>
            <div className="mt-1.5 text-[11px] text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}