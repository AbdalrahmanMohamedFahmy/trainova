import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./matches.initialState";
import {
  fetchCandidateMatches,
  addCandidateMatch,
  deleteCandidateMatch,
} from "./matches.thunks";

// ============================================================
// SLICE
// ============================================================

const candidateMatchesSlice = createSlice({
  name: "candidateMatches",
  initialState,
  reducers: {
    clearMatches: (state) => {
      state.list = [];
      state.count = 0;
      state.error = null;
    },
    clearMutationError: (state) => {
      state.mutationError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // -------- fetchCandidateMatches --------
      .addCase(fetchCandidateMatches.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCandidateMatches.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.data;
        state.count = action.payload.count;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchCandidateMatches.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // -------- addCandidateMatch --------
      .addCase(addCandidateMatch.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(addCandidateMatch.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list.unshift(action.payload);
        state.count += 1;
       
      })
      .addCase(addCandidateMatch.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      })

      // -------- deleteCandidateMatch --------
      .addCase(deleteCandidateMatch.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(deleteCandidateMatch.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list = state.list.filter((m) => m.id !== action.payload);
        state.count -= 1;
      })
      .addCase(deleteCandidateMatch.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      });
  },
});

export const { clearMatches, clearMutationError } = candidateMatchesSlice.actions;

export default candidateMatchesSlice.reducer;   