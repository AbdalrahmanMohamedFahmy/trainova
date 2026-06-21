"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  fetchCandidateSeasonStatistics,
  clearSeasonStatistics,
} from "@/features/candidate/seasonStatistics";

/**
 * مصدر واحد لتحميل إحصائيات الموسم بتاعة اللاعب النشط حاليًا.
 * بيمسح الـ list فورًا عند تغيير اللاعب عشان منوريش أرقام لاعب سابق
 * تحت اسم لاعب جديد (الـ slice فيه currentCandidateId guard بيمنع
 * الكتابة الغلط، بس مبيمسحش الـ list القديمة فورًا لوحده).
 */
export function useCandidateSeasonStatistics(candidateId: string | null) {
  const dispatch = useAppDispatch();

  const seasonStats = useAppSelector((state) => state.candidateSeasonStatistics.list);
  const seasonStatsLoading = useAppSelector(
    (state) => state.candidateSeasonStatistics.isLoading,
  );

  useEffect(() => {
    dispatch(clearSeasonStatistics());

    if (candidateId) {
      dispatch(fetchCandidateSeasonStatistics({ candidateId }));
    }
  }, [candidateId, dispatch]);

  return { seasonStats, seasonStatsLoading };
}