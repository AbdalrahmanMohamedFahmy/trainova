"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { ALL_MONTHS, ALL_PLAYERS, getMonthLabel } from "../.././../components/Scouting/Timeline/timeline-utils";
import { useActiveCandidate } from "../.././../components/Scouting/Timeline/useActiveCandidate";
import { useCandidateMatches } from "../.././../components/Scouting/Timeline/useCandidateMatches";
import { useCandidateSeasonStatistics } from "../.././../components/Scouting/Timeline/useCandidateSeasonStatistics";

import TimelineStats from "../../../components/Scouting/Timeline/Timelinestats";
import TimelineFilterBar from "../../../components/Scouting/Timeline/Timelinefilterbar";
import TimelineFeed from "../../../components/Scouting/Timeline/Timelinefeed";
import TimelineSidebar from "../../../components/Scouting/Timeline/Timelinesidebar";

export default function TimelinePage() {
  const [search, setSearch] = useState("");
  const [monthFilter, setMonthFilter] = useState(ALL_MONTHS);
  const [playerFilter, setPlayerFilter] = useState(ALL_PLAYERS);

  // مصدر واحد لكل بيانات اللاعب النشط: candidates + activeCandidateId + activeCandidate.
  // الـ fetch بتاع الـ candidates بيحصل هنا مرة واحدة بس.
  const { candidates, activeCandidateId, activeCandidate } =
    useActiveCandidate(playerFilter);

  // مصدر واحد لماتشات اللاعب النشط — الـ fetch بيحصل هنا مرة واحدة بس
  // (قبل كده كان TimelineStats و TimelineFeed كل واحد بيعمل fetch لوحده).
  const { matchesList, matchesLoading } = useCandidateMatches(activeCandidateId);

  // مصدر واحد لإحصائيات الموسم بتاعة اللاعب النشط
  const { seasonStats } = useCandidateSeasonStatistics(activeCandidateId);

  // قايمة الشهور بتتحسب من ماتشات اللاعب الحالي/المختار (مش كل اللاعبين مع بعض)
  const months = useMemo(() => {
    const distinct = new Set(matchesList.map((m) => getMonthLabel(m.matchDate)));
    return Array.from(distinct).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime(),
    );
  }, [matchesList]);

  return (
    <div>
      {/* HEADER */}
      <div className="mb-7 flex items-start justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-bold">Scout Timeline</h1>
          <p className="text-[13px] text-text-secondary">
            Full scouting activity log — matches, evaluations, reports, and decisions
          </p>
        </div>

        <button className="flex items-center gap-1.5 rounded-lg border border-gray-700 bg-transparent px-4 py-2 text-[13px] font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-gray-100">
          <Download size={14} />
          Export Log
        </button>
      </div>

      <TimelineStats
        activeCandidate={activeCandidate}
        playerFilter={playerFilter}
        monthFilter={monthFilter}
        matchesList={matchesList}
        matchesLoading={matchesLoading}
      />

      <TimelineFilterBar
        search={search}
        onSearchChange={setSearch}
        monthFilter={monthFilter}
        onMonthChange={setMonthFilter}
        months={months}
        playerFilter={playerFilter}
        onPlayerChange={setPlayerFilter}
        candidates={candidates}
      />

      <div className="grid grid-cols-[1fr_320px] gap-6">
        <TimelineFeed
          matchesList={matchesList}
          monthFilter={monthFilter}
          search={search}
        />
        <TimelineSidebar
          activeCandidate={activeCandidate}
          candidates={candidates}
          seasonStats={seasonStats}
        />
      </div>
    </div>
  );
}