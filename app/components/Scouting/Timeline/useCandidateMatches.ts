"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchCandidateMatches, clearMatches } from "@/features/candidate/matches";

/**
 * مصدر واحد لتحميل matches اللاعب النشط حاليًا.
 * بيتنادى مرة واحدة بس (من page.tsx) — الكومبوننتس التانية (Stats/Feed)
 * بتاخد matchesList كـ prop بدل ما كل واحد فيهم يعمل fetch بنفسه.
 *
 * بيمسح الـ list فورًا عند تغيير اللاعب عشان منوريش بيانات لاعب سابق
 * تحت اسم لاعب جديد لحد ما الطلب الجديد يخلص.
 */
export function useCandidateMatches(candidateId: string | null) {
  const dispatch = useAppDispatch();

  const matchesList = useAppSelector((state) => state.candidateMatches.list);
  const matchesLoading = useAppSelector((state) => state.candidateMatches.isLoading);
  const matchesError = useAppSelector((state) => state.candidateMatches.error);

  useEffect(() => {
    dispatch(clearMatches());

    if (candidateId) {
      dispatch(fetchCandidateMatches({ candidateId }));
    }
  }, [candidateId, dispatch]);

  return { matchesList, matchesLoading, matchesError };
}