"use client";

import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchCandidates } from "@/features/candidate/candidates";
import { ALL_PLAYERS } from "../Timeline/timeline-utils";

/**
 * مصدر واحد لـ:
 * - تحميل قايمة الـ candidates (مرة واحدة، مع حماية من infinite retry loop)
 * - حساب أعلى لاعب تقييم (يُستخدم كـ default لو مفيش لاعب متفلتر)
 * - تحديد الـ activeCandidateId/activeCandidate بناءً على playerFilter
 *
 * أي كومبوننت محتاج اللاعب النشط حاليًا لازم يستخدم الـ hook ده بدل ما
 * يعيد كتابة نفس المنطق (وده اللي كان بيسبب fetch مكرر + كود مكرر).
 */
export function useActiveCandidate(playerFilter: string) {
  const dispatch = useAppDispatch();

  const candidates = useAppSelector((state) => state.candidates.list);
  const candidatesLoading = useAppSelector((state) => state.candidates.isLoading);
  const candidatesError = useAppSelector((state) => state.candidates.error);

  useEffect(() => {
    // !candidatesError عشان منعملش retry لانهائي لو الطلب فشل
    if (candidates.length === 0 && !candidatesLoading && !candidatesError) {
      dispatch(fetchCandidates({}));
    }
  }, [candidates.length, candidatesLoading, candidatesError, dispatch]);

  const topRatedCandidateId = useMemo(() => {
    if (candidates.length === 0) return null;
    return candidates.reduce((top, c) =>
      c.scoutRating > top.scoutRating ? c : top,
    ).id;
  }, [candidates]);

  const activeCandidateId =
    playerFilter !== ALL_PLAYERS ? playerFilter : topRatedCandidateId;

  const activeCandidate = useMemo(
    () => candidates.find((c) => c.id === activeCandidateId) ?? null,
    [candidates, activeCandidateId],
  );

  return {
    candidates,
    candidatesLoading,
    candidatesError,
    activeCandidateId,
    activeCandidate,
  };
}