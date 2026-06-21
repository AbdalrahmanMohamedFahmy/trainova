import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./seasonStatistics.initialState";
import {
  fetchCandidateSeasonStatistics,
  addCandidateSeasonStatistic,
  deleteCandidateSeasonStatistic,
} from "./seasonStatistics.thunks";

// ============================================================
// SLICE
// ============================================================

const candidateSeasonStatisticsSlice = createSlice({
  name: "candidateSeasonStatistics",
  initialState,
  reducers: {
    clearSeasonStatistics: (state) => {
      state.list = [];
      state.count = 0;
      state.error = null;
      state.currentCandidateId = null;
    },
    clearMutationError: (state) => {
      state.mutationError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCandidateSeasonStatistics.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        state.currentCandidateId = action.meta.arg.candidateId;
      })
      .addCase(fetchCandidateSeasonStatistics.fulfilled, (state, action) => {
        if (action.payload.candidateId !== state.currentCandidateId) {
          return;
        }
        state.isLoading = false;
        state.list = action.payload.data;
        state.count = action.payload.count;
      })
      .addCase(fetchCandidateSeasonStatistics.rejected, (state, action) => {
        if (action.meta.arg.candidateId !== state.currentCandidateId) {
          return;
        }
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(addCandidateSeasonStatistic.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(addCandidateSeasonStatistic.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list.unshift({
          ...action.payload,
          totalCount: state.count + 1,
        });
        state.count += 1;
      })
      .addCase(addCandidateSeasonStatistic.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      })

      .addCase(deleteCandidateSeasonStatistic.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(deleteCandidateSeasonStatistic.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list = state.list.filter((s) => s.id !== action.payload);
        state.count -= 1;
      })
      .addCase(deleteCandidateSeasonStatistic.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      });
  },
});

export const { clearSeasonStatistics, clearMutationError } =
  candidateSeasonStatisticsSlice.actions;

export default candidateSeasonStatisticsSlice.reducer;