"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../../../lib/store";
import {
  CandidateStatus,
  hasStatus,
  PositionLabels,
} from "../../../../features/candidate/candidates/candidates.types";
import type { Candidate as ReduxCandidate } from "../../../../features/candidate/candidates/candidates.types";
import type { SeasonStatistic } from "../../../../features/candidate/seasonStatistics/seasonStatistics.types";
import axiosInstance from "../../../../lib/axios";
import { updateCandidateStatus } from "../../../../features/candidate/candidates/candidates.thunks";

interface ShortlistCardData {
  id: string;
  name: string;
  position: string;
  club: string;
  age: number;
  flag: string;
  rating: number;
  goals: number | null;
  assists: number | null;
  matches: number | null;
  status: string;
  note: string | null;
  skills: { label: string; value: number; colorClass?: string }[];
}

function mapCandidate(c: ReduxCandidate): ShortlistCardData {
  return {
    id: c.id,
    name: c.fullName,
    position: PositionLabels[c.position],
    club: c.currentTeamName,
    age: c.age,
    flag: c.nationality,
    rating: c.scoutRating,
    goals: null,
    assists: null,
    matches: c.matchesWatchedCount,
    status: hasStatus(c.status, CandidateStatus.OnTrial)
      ? "On Trial"
      : hasStatus(c.status, CandidateStatus.Signed)
        ? "Signed"
        : hasStatus(c.status, CandidateStatus.Rejected)
          ? "Rejected"
          : "Shortlisted",
    note: c.notesSnippet,
    skills: [
      { label: "Pace", value: c.pace, colorClass: "bg-green-400" },
      { label: "Shooting", value: c.shooting, colorClass: "bg-blue-400" },
      { label: "Dribbling", value: c.dribbling, colorClass: "bg-yellow-400" },
    ],
  };
}

export default function ShortlistGrid() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { list } = useSelector((state: RootState) => state.candidates);
  const [activeTab, setActiveTab] = useState("All");
  const [seasonStatsMap, setSeasonStatsMap] = useState<
    Record<string, { goals: number; assists: number }>
  >({});
  // optimistic update: نخزن الـ ids اللي اتغيرت محلياً
  const [onTrialIds, setOnTrialIds] = useState<Set<string>>(new Set());

  const allShortlisted = useMemo(
    () => list.filter((c) => hasStatus(c.status, CandidateStatus.Shortlisted)),
    [list],
  );

  const mappedAll = useMemo(
    () => allShortlisted.map(mapCandidate),
    [allShortlisted],
  );

  useEffect(() => {
    if (allShortlisted.length === 0) return;

    const fetchStats = async () => {
      const results = await Promise.allSettled(
        allShortlisted.map((c) =>
          axiosInstance
            .get(`/api/profiles/candidates/${c.id}/season-statistics`)
            .then((res) => ({
              id: c.id,
              data: res.data.data as SeasonStatistic[],
            })),
        ),
      );

      const map: Record<string, { goals: number; assists: number }> = {};

      for (const result of results) {
        if (result.status !== "fulfilled" || !result.value.data.length)
          continue;

        const latest = [...result.value.data].sort((a, b) =>
          b.season.localeCompare(a.season),
        )[0];

        map[result.value.id] = {
          goals: latest.goals,
          assists: latest.assists,
        };
      }

      setSeasonStatsMap(map);
    };

    fetchStats();
  }, [allShortlisted]);

  const mappedWithStats = useMemo(
    () =>
      mappedAll.map((c) => ({
        ...c,
        goals: seasonStatsMap[c.id]?.goals ?? null,
        assists: seasonStatsMap[c.id]?.assists ?? null,
        // لو الـ id موجود في الـ onTrialIds، غيّر الـ status محلياً
        status: onTrialIds.has(c.id) ? "On Trial" : c.status,
      })),
    [mappedAll, seasonStatsMap, onTrialIds],
  );

  const positionTabs = useMemo(() => {
    const counts = new Map<string, number>();
    mappedWithStats.forEach((c) => {
      counts.set(c.position, (counts.get(c.position) ?? 0) + 1);
    });
    return [
      { label: "All", count: mappedWithStats.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [mappedWithStats]);

  const shortlisted = useMemo(() => {
    const filtered =
      activeTab === "All"
        ? mappedWithStats
        : mappedWithStats.filter((c) => c.position === activeTab);
    return [...filtered].sort((a, b) => b.rating - a.rating);
  }, [mappedWithStats, activeTab]);

  const handleToggleTrial = async (id: string, isOnTrial: boolean) => {
    if (isOnTrial) {
      setOnTrialIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } else {
      setOnTrialIds((prev) => new Set(prev).add(id));
    }

    const result = await dispatch(
      updateCandidateStatus({
        id,
        status: CandidateStatus.OnTrial,
        add: !isOnTrial,
      }),
    );

    // لو فشل، ارجّع الحالة
    if (updateCandidateStatus.rejected.match(result)) {
      if (isOnTrial) {
        setOnTrialIds((prev) => new Set(prev).add(id));
      } else {
        setOnTrialIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    }
  };

  return (
    <>
      {/* POSITION TABS */}
      <div className="mb-6 flex flex-wrap gap-2">
        {positionTabs.map((t) => (
          <button
            key={t.label}
            onClick={() => setActiveTab(t.label)}
            className={`rounded-full px-4 py-1.5 text-xs transition-colors ${
              activeTab === t.label
                ? "border border-green-500 bg-green-500/15 text-green-400"
                : "border border-gray-700 text-gray-400 hover:bg-gray-800"
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* GRID */}
      {shortlisted.length === 0 ? (
        <div className="mb-8 rounded-xl border border-gray-700 bg-slate-800 p-10 text-center text-[13px] text-gray-400">
          No shortlisted players in this position.
        </div>
      ) : (
        <div className="mb-8 grid grid-cols-3 gap-5">
          {shortlisted.map((c, i) => (
            <div
              key={c.id}
              className={`relative rounded-xl border bg-slate-800 p-5 ${
                i === 0 ? "border-green-500" : "border-gray-700"
              }`}
            >
              {/* RANK BADGE */}
              <div
                className={`absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  i === 0
                    ? "bg-green-500 text-black"
                    : "bg-slate-700 text-gray-400"
                }`}
              >
                {i + 1}
              </div>

              <div className="mt-3 text-[15px] font-bold">{c.name}</div>
              <div className="mb-3 text-[11px] text-gray-400">
                {c.position} · {c.club} · Age {c.age} · {c.flag}
              </div>

              <div className="mb-2 flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold text-green-400">
                    {c.rating}
                  </div>
                  <div className="text-[10px] text-gray-400">Scout Rating</div>
                </div>
                <span className="rounded-md bg-green-500/15 px-2 py-0.5 text-[11px] font-semibold text-green-400">
                  {c.position}
                </span>
              </div>

              <div className="my-3 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Goals", value: c.goals, color: "text-green-400" },
                  {
                    label: "Assists",
                    value: c.assists,
                    color: "text-blue-400",
                  },
                  { label: "Matches", value: c.matches, color: "text-white" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className={`text-sm font-bold ${s.color}`}>
                      {s.value ?? "—"}
                    </div>
                    <div className="text-[10px] text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mb-3 space-y-2">
                {c.skills.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <div className="mb-1 flex justify-between text-xs text-gray-400">
                      <span>{s.label}</span>
                      <span className="font-semibold text-white">
                        {s.value}
                      </span>
                    </div>
                    <div className="h-[5px] overflow-hidden rounded-full bg-gray-700">
                      <div
                        className={`h-full rounded-full ${s.colorClass}`}
                        style={{ width: `${s.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {c.note && (
                <div className="mb-3 rounded-lg bg-slate-900 p-2 text-[11px] leading-relaxed text-gray-400">
                  {c.note}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/scouting/candidates?id=${c.id}`)}
                  className="flex flex-1 justify-center rounded-lg border border-gray-700 px-4 py-2 text-[11px] font-medium text-gray-300 transition-colors hover:bg-gray-800"
                >
                  View Profile
                </button>
                <button
                  onClick={() =>
                    handleToggleTrial(c.id, c.status === "On Trial")
                  }
                  className={`flex flex-1 justify-center rounded-lg px-4 py-2 text-[11px] font-medium transition-colors ${
                    c.status === "On Trial"
                      ? "border border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                      : "bg-green-500 text-black hover:bg-green-400"
                  }`}
                >
                  {c.status === "On Trial" ? "On Trial " : "Recommend Trial"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
