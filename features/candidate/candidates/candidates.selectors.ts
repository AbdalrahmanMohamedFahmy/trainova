import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/lib/redux/store"; // ظبط الباث ده حسب مكان store عندك

// ============================================================
// SELECTORS
// ============================================================

const selectCandidatesList = (state: RootState) => state.candidates.list;

// بيرجع اللاعب اللي عنده أعلى scoutRating، أو null لو القائمة فاضية
export const selectTopRatedCandidate = createSelector(
  [selectCandidatesList],
  (list) => {
    if (list.length === 0) return null;

    return list.reduce((top, current) =>
      current.scoutRating > top.scoutRating ? current : top
    );
  }
);