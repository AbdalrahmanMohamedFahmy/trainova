"use client";

import { CircleCheck } from "lucide-react";
import { useMemo } from "react";
import { ALL_MONTHS, getMonthLabel } from "../../../components/Scouting/Timeline/timeline-utils";
import type { CandidateMatch } from "@/features/candidate/matches";

const matchStyle = {
  icon: <CircleCheck size={14} className="text-blue-400" />,
  dot: "border-blue-500/40 bg-blue-500/10",
  border: "border-l-blue-500",
  badge: "bg-blue-500/10 text-blue-400",
  badgeText: "Match Watch",
};

interface Props {
  matchesList: CandidateMatch[]; // ⬅️ جاي من useCandidateMatches في page.tsx
  monthFilter: string; // "All" أو label الشهر
  search?: string; // نص البحث (اختياري) بيدور في اسم الماتش وملاحظات السكاوت
}

export default function TimelineFeed({
  matchesList,
  monthFilter,
  search = "",
}: Props) {
  const filteredMatches = useMemo(() => {
    let result = matchesList;

    if (monthFilter !== ALL_MONTHS) {
      result = result.filter((m) => getMonthLabel(m.matchDate) === monthFilter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (m) =>
          m.matchName.toLowerCase().includes(q) ||
          m.scoutNotes?.toLowerCase().includes(q),
      );
    }

    return [...result].sort(
      (a, b) => new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime(),
    );
  }, [matchesList, monthFilter, search]);

  const groupedByMonth = useMemo(() => {
    const groups: { label: string; matches: typeof filteredMatches }[] = [];

    filteredMatches.forEach((m) => {
      const label = getMonthLabel(m.matchDate);
      let group = groups.find((g) => g.label === label);
      if (!group) {
        group = { label, matches: [] };
        groups.push(group);
      }
      group.matches.push(m);
    });

    return groups;
  }, [filteredMatches]);

  if (groupedByMonth.length === 0) {
    return (
      <div className="rounded-xl border border-gray-700 bg-slate-800 p-10 text-center text-[13px] text-gray-400">
        No matches found for these filters.
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      {groupedByMonth.map((month) => (
        <div key={month.label} className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <h3 className="whitespace-nowrap text-[15px] font-semibold text-white">
              {month.label}
            </h3>
            <div className="h-px flex-1 bg-gray-700" />
            <span className="whitespace-nowrap text-xs text-gray-400">
              {month.matches.length} matches
            </span>
          </div>

          {month.matches.map((m) => (
            <div key={m.id} className="mb-4 flex gap-4">
              <div className="flex w-16 shrink-0 flex-col items-center">
                <div className="mb-1 text-center text-[11px] leading-tight text-gray-400">
                  {new Date(m.matchDate).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                  })}
                </div>
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border ${matchStyle.dot}`}
                >
                  {matchStyle.icon}
                </div>
              </div>

              <div
                className={`flex-1 rounded-xl border border-gray-700 border-l-[3px] bg-slate-800 p-4 ${matchStyle.border}`}
              >
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${matchStyle.badge}`}
                    >
                      {matchStyle.badgeText}
                    </span>
                    <div className="mt-1.5 text-sm font-semibold text-white">
                      {m.matchName}
                    </div>
                  </div>
                  <div className="shrink-0 text-xs font-semibold text-blue-400">
                    ⭐ {m.rating.toFixed(1)}
                  </div>
                </div>

                {m.scoutNotes && (
                  <p className="text-xs text-gray-400">{m.scoutNotes}</p>
                )}

                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-gray-700 px-2 py-1 text-[11px] text-gray-400">
                    Goals: {m.goals}
                  </span>
                  <span className="rounded-md border border-gray-700 px-2 py-1 text-[11px] text-gray-400">
                    Assists: {m.assists}
                  </span>
                  <span className="rounded-md border border-gray-700 px-2 py-1 text-[11px] text-gray-400">
                    Rating: {m.rating.toFixed(1)}
                  </span>
                </div>

                <div className="mt-2 flex gap-3 text-[11px] text-gray-400">
                  <span>
                    {new Date(m.matchDate).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}