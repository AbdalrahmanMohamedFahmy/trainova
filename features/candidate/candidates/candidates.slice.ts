import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CandidatesFilters } from "./candidates.types";
import { initialState } from "./candidates.initialState";
import {
  fetchCandidates,
  createCandidate,
  updateCandidateStatus,
  deleteCandidate,
} from "./candidates.thunks";

// ============================================================
// SLICE
// ============================================================

const candidatesSlice = createSlice({
  name: "candidates",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<CandidatesFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
  extraReducers: (builder) => {
    builder
      // -------- fetchCandidates --------
      .addCase(fetchCandidates.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCandidates.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.data;
        state.count = action.payload.count;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchCandidates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // -------- createCandidate --------
      .addCase(createCandidate.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(createCandidate.fulfilled, (state, action) => {
        state.isMutating = false;
        // نضيفه في أول القائمة عشان يظهر فورًا من غير ما نعمل refetch
        state.list.unshift(action.payload);
        state.totalCount += 1;
      })
      .addCase(createCandidate.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      })

      // -------- updateCandidateStatus --------
      .addCase(updateCandidateStatus.fulfilled, (state, action) => {
        const candidate = state.list.find((c) => c.id === action.payload.id);
        if (candidate) {
          if (action.payload.add) {
            candidate.status = candidate.status | action.payload.status;
          } else {
            candidate.status = candidate.status & ~action.payload.status;
          }
        }
      })
      .addCase(updateCandidateStatus.rejected, (state, action) => {
        state.mutationError = action.payload as string;
      })

      // -------- deleteCandidate --------
      .addCase(deleteCandidate.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(deleteCandidate.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list = state.list.filter((c) => c.id !== action.payload);
        state.totalCount -= 1;
      })
      .addCase(deleteCandidate.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      });
  },
});

export const { setFilters, resetFilters } = candidatesSlice.actions;
export default candidatesSlice.reducer;