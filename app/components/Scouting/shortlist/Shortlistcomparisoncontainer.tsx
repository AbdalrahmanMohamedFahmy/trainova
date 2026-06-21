"use client";

import { useMemo, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../lib/store"; // عدّل المسار
import {
  CandidateStatus,
  hasStatus,
} from "../../../../features/candidate/candidates/candidates.types"; // عدّل المسار
import ShortlistComparison from "./ShortlistComparison";

// بيرجع آخر موسم للاعب معيّن، بالاعتماد على ترتيب الـ season string (مثال: "2024/2025")
// لو فيه أكتر من سجل لنفس الموسم بيرجع أول واحد لاقيه
function getLatestSeasonStat(
  seasonStats: { candidateId: string; season: string; goals: number; assists: number }[],
  candidateId: string,
) {
  const candidateStats = seasonStats.filter((s) => s.candidateId === candidateId);
  if (candidateStats.length === 0) return undefined;
  return candidateStats.reduce((latest, current) =>
    current.season > latest.season ? current : latest,
  );
}

export default function ShortlistComparisonContainer() {
  const { list } = useSelector((state: RootState) => state.candidates);
  const { list: seasonStats } = useSelector(
    (state: RootState) => state.candidateSeasonStatistics,
  );

  // مصدر واحد للـ raw shortlisted candidates، مستخدم في الاتنين:
  // الـ dropdown options ولوكاب اللاعبين، عشان نضمن اتساق الداتا
  const allShortlisted = useMemo(
    () => list.filter((c) => hasStatus(c.status, CandidateStatus.Shortlisted)),
    [list],
  );

  const [playerAId, setPlayerAId] = useState<string | undefined>(undefined);
const [playerBId, setPlayerBId] = useState<string | undefined>(undefined);

// لما الداتا توصل، نحدد أول لاعبين تلقائياً لو مفيش اختيار
useEffect(() => {
  if (allShortlisted.length >= 2) {
    if (!playerAId) setPlayerAId(allShortlisted[0].id);
    if (!playerBId) setPlayerBId(allShortlisted[1].id);
  }
}, [allShortlisted]);

  const playerA = allShortlisted.find((c) => c.id === playerAId);
  const playerB = allShortlisted.find((c) => c.id === playerBId);

  const comparisonRows = useMemo(() => {
    if (!playerA || !playerB) return [];

    const rows = [
      { label: "Scout Rating", a: playerA.scoutRating, b: playerB.scoutRating, higherIsBetter: true },
      { label: "Age", a: playerA.age, b: playerB.age, higherIsBetter: false },
      { label: "Pace", a: playerA.pace, b: playerB.pace, higherIsBetter: true },
      { label: "Shooting", a: playerA.shooting, b: playerB.shooting, higherIsBetter: true },
      { label: "Dribbling", a: playerA.dribbling, b: playerB.dribbling, higherIsBetter: true },
      { label: "Passing", a: playerA.passing, b: playerB.passing, higherIsBetter: true },
      { label: "Physicality", a: playerA.physicality, b: playerB.physicality, higherIsBetter: true },
      { label: "Defending", a: playerA.defending, b: playerB.defending, higherIsBetter: true },
      { label: "Positioning", a: playerA.positioning, b: playerB.positioning, higherIsBetter: true },
      { label: "Vision", a: playerA.vision, b: playerB.vision, higherIsBetter: true },
      { label: "Market Value", a: playerA.marketValue, b: playerB.marketValue, higherIsBetter: true },
      { label: "Matches Watched", a: playerA.matchesWatchedCount, b: playerB.matchesWatchedCount, higherIsBetter: true },
    ];

    // Goals/Assists من آخر موسم بس - مش موجودين على مستوى Candidate نفسه
    const latestA = getLatestSeasonStat(seasonStats, playerA.id);
    const latestB = getLatestSeasonStat(seasonStats, playerB.id);

    // لو الاتنين معندهمش أي season stats، نسيب الصفوف دي بره خالص بدل ما نعرض 0 مضلل
    if (latestA || latestB) {
      rows.push(
        { label: "Goals (Last Season)", a: latestA?.goals ?? 0, b: latestB?.goals ?? 0, higherIsBetter: true },
        { label: "Assists (Last Season)", a: latestA?.assists ?? 0, b: latestB?.assists ?? 0, higherIsBetter: true },
      );
    }

    return rows;
  }, [playerA, playerB, seasonStats]);

  return (
    <ShortlistComparison
      allShortlisted={allShortlisted}
      playerA={playerA}
      playerB={playerB}
      playerAId={playerAId}
      playerBId={playerBId}
      onPlayerAChange={setPlayerAId}
      onPlayerBChange={setPlayerBId}
      comparisonRows={comparisonRows}
    />
  );
}