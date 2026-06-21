"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchCandidates } from "@/features/candidate/candidates/candidates.thunks";
import { fetchCandidateSeasonStatistics } from "@/features/candidate/seasonStatistics/seasonStatistics.thunks";
import { PositionLabels, type Candidate } from "@/features/candidate/candidates/candidates.types";
import type { SeasonStatistic } from "@/features/candidate/seasonStatistics/seasonStatistics.types";

// ============================================================
// DERIVED STATS
// ============================================================

interface ComparisonStat {
  label: string;
  value: string;
  numericValue: number;
}

function buildComparisonStats(
  player: Candidate,
  season: SeasonStatistic | null
): ComparisonStat[] {
  const goals = season?.goals ?? Math.round((player.shooting / 100) * 20);
  const assists = season?.assists ?? Math.round((player.vision / 100) * 15);
  const passAccuracy = season?.passAccuracy ?? player.passing;
  const shotsPer90 = season?.shotsPer90 ?? Number((player.shooting / 10).toFixed(1));

  const dribblesPer90 = Number((player.dribbling / 10).toFixed(1));
  const distancePerMatch = Number((6 + (player.physicality / 100) * 5).toFixed(1));

  return [
    { label: "Goals (Season)", value: `${goals}`, numericValue: goals },
    { label: "Assists", value: `${assists}`, numericValue: assists },
    { label: "Pass Accuracy", value: `${passAccuracy}%`, numericValue: passAccuracy },
    { label: "Shots/90", value: `${shotsPer90}`, numericValue: shotsPer90 },
    {
      label: "Distance/Match",
      value: `${distancePerMatch} km`,
      numericValue: distancePerMatch,
    },
    { label: "Dribbles/90", value: `${dribblesPer90}`, numericValue: dribblesPer90 },
    {
      label: "Scout Rating",
      value: `${player.scoutRating}`,
      numericValue: player.scoutRating,
    },
  ];
}

// ============================================================
// COMPONENT
// ============================================================

export default function PlayerComparison() {
  const dispatch = useAppDispatch();
  const candidates = useAppSelector((state) => state.candidates.list);

  useEffect(() => {
    if (candidates.length === 0) {
      dispatch(fetchCandidates({}));
    }
  }, [dispatch, candidates.length]);

  const [playerAId, setPlayerAId] = useState<string>("");
  const [playerBId, setPlayerBId] = useState<string>("");

  useEffect(() => {
    if (candidates.length >= 2 && !playerAId && !playerBId) {
      setPlayerAId(candidates[0].id);
      setPlayerBId(candidates[1].id);
    }
  }, [candidates, playerAId, playerBId]);

  const [seasonStatsA, setSeasonStatsA] = useState<SeasonStatistic | null>(null);
  const [seasonStatsB, setSeasonStatsB] = useState<SeasonStatistic | null>(null);

  useEffect(() => {
    if (!playerAId) return;
    setSeasonStatsA(null);
    dispatch(fetchCandidateSeasonStatistics({ candidateId: playerAId }))
      .unwrap()
      .then((res) => setSeasonStatsA(res.data[0] ?? null))
      .catch(() => setSeasonStatsA(null));
  }, [dispatch, playerAId]);

  useEffect(() => {
    if (!playerBId) return;
    setSeasonStatsB(null);
    dispatch(fetchCandidateSeasonStatistics({ candidateId: playerBId }))
      .unwrap()
      .then((res) => setSeasonStatsB(res.data[0] ?? null))
      .catch(() => setSeasonStatsB(null));
  }, [dispatch, playerBId]);

  const playerA = candidates.find((c) => c.id === playerAId);
  const playerB = candidates.find((c) => c.id === playerBId);

  const statsA = useMemo(
    () => (playerA ? buildComparisonStats(playerA, seasonStatsA) : []),
    [playerA, seasonStatsA]
  );
  const statsB = useMemo(
    () => (playerB ? buildComparisonStats(playerB, seasonStatsB) : []),
    [playerB, seasonStatsB]
  );

  const rows = useMemo(
    () =>
      statsA.map((statA, i) => {
        const statB = statsB[i];
        return {
          label: statA.label,
          valueA: statA.value,
          valueB: statB?.value ?? "—",
          strongA: !!statB && statA.numericValue > statB.numericValue,
          strongB: !!statB && statB.numericValue > statA.numericValue,
        };
      }),
    [statsA, statsB]
  );

  const optionsForA = candidates.filter((c) => c.id !== playerBId);
  const optionsForB = candidates.filter((c) => c.id !== playerAId);

  if (!playerA || !playerB) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 text-sm text-gray-400">
       loading player ..
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900">
      <div className="flex items-center justify-between border-b border-gray-800 px-5 py-4">
        <span className="text-[15px] font-semibold text-white">Side-by-Side Comparison</span>

        <div className="flex items-center gap-2">
          <select
            value={playerAId}
            onChange={(e) => setPlayerAId(e.target.value)}
            className="rounded-lg border border-gray-700 bg-gray-900 px-2 py-1.5 text-xs font-medium text-gray-300 transition-colors outline-none hover:bg-gray-800 hover:text-white"
          >
            {optionsForA.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>

          <span className="text-xs text-gray-400">vs</span>

          <select
            value={playerBId}
            onChange={(e) => setPlayerBId(e.target.value)}
            className="rounded-lg border border-gray-700 bg-gray-900 px-2 py-1.5 text-xs font-medium text-gray-300 transition-colors outline-none hover:bg-gray-800 hover:text-white"
          >
            {optionsForB.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3">
          {/* HEADER ROW */}
          <div className="border-b border-gray-800 px-3 py-2.5 pt-3" />
          <div className="border-x border-gray-800 bg-green-500/5 border-b border-gray-800 px-3 py-2.5 pt-3 text-xs font-bold uppercase tracking-wide text-green-400">
            {playerA.fullName}{" "}
            <span className="font-normal text-gray-400">({PositionLabels[playerA.position]})</span>
          </div>
          <div className="border-r border-gray-800 border-b border-gray-800 px-3 py-2.5 pt-3 text-xs font-bold uppercase tracking-wide text-blue-400">
            {playerB.fullName}{" "}
            <span className="font-normal text-gray-400">({PositionLabels[playerB.position]})</span>
          </div>

          {/* STAT ROWS */}
          {rows.map((row, i) => {
            const isLast = i === rows.length - 1;

            return (
              <div key={row.label} className="contents">
                <div
                  className={`text-gray-400 px-3 py-2.5 text-[13px] border-b border-gray-800 ${
                    isLast ? "last:border-0" : ""
                  }`}
                >
                  {row.label}
                </div>

                <div
                  className={`border-x border-gray-800 bg-green-500/5 px-3 py-2.5 text-[13px] border-b border-gray-800 ${
                    isLast ? "last:border-0" : ""
                  } ${row.strongA ? "font-semibold text-green-400" : "text-gray-400"}`}
                >
                  {row.valueA}
                </div>

                <div
                  className={`border-r border-gray-800 px-3 py-2.5 text-[13px] border-b border-gray-800 ${
                    isLast ? "last:border-0" : ""
                  } ${row.strongB ? "font-semibold text-green-400" : "text-gray-400"}`}
                >
                  {row.valueB}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}