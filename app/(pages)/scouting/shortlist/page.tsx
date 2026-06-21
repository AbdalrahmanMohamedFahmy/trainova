"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../../lib/store"; // عدّل المسار حسب مكانه عندك
import { fetchCandidates } from "../../../../features/candidate/candidates/candidates.thunks"; // عدّل المسار حسب مكانه عندك

import ShortlistSummary from "../../../components/Scouting/shortlist/ShortlistSummary";
import ShortlistGrid from "../../../components/Scouting/shortlist/ShortlistGrid";
import ShortlistComparisonContainer from "../../../components/Scouting/shortlist/Shortlistcomparisoncontainer";

export default function ShortlistPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { filters } = useSelector((state: RootState) => state.candidates);

  // الـ Redux store بيتصفر بالكامل عند أي refresh للصفحة (طبيعة الـ SPA state).
  // من غير الـ dispatch ده، state.candidates.list بترجع لقيمتها الافتراضية []
  // وتفضل فاضية للأبد لحد ما حد يعمل fetch من مكان تاني. الكومبوننتس التلاتة
  // تحت (Summary, Grid, ComparisonContainer) كلهم بيقروا من نفس الـ list دي،
  // فمحتاجين fetch واحد بس هنا.
  useEffect(() => {
    dispatch(fetchCandidates(filters));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  return (
    <div>
      <div className="mb-7">
        <h1 className="mb-1 text-2xl font-bold">Shortlist</h1>

        <p className="text-[13px] text-gray-400">
          Priority candidates ready for trial and head coach review
        </p>
      </div>

      <ShortlistSummary />

      <ShortlistGrid />

      <ShortlistComparisonContainer />
    </div>
  );
}