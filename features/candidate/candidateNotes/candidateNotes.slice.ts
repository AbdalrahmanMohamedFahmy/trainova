import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./candidateNotes.initialState";
import {
  fetchCandidateNotes,
  addCandidateNote,
  deleteCandidateNote,
} from "./candidateNotes.thunks";

// ============================================================
// SLICE
// ============================================================

const candidateNotesSlice = createSlice({
  name: "candidateNotes",
  initialState,
  reducers: {
    clearNotes: (state) => {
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
      // -------- fetchCandidateNotes --------
      .addCase(fetchCandidateNotes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCandidateNotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.data;
        state.count = action.payload.count;
      })
      .addCase(fetchCandidateNotes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // -------- addCandidateNote --------
      .addCase(addCandidateNote.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(addCandidateNote.fulfilled, (state, action) => {
        state.isMutating = false;
        // نضيف الملاحظة في أول القائمة فورًا بدون refetch
        state.list.unshift({
          id: action.payload.id,
          text: action.payload.text,
          createdBy: "",
          createdByName: "",
          createdAt: action.payload.createdAt,
          totalCount: state.count + 1,
        });
        state.count += 1;
      })
      .addCase(addCandidateNote.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      })

      // -------- deleteCandidateNote --------
      .addCase(deleteCandidateNote.pending, (state) => {
        state.isMutating = true;
        state.mutationError = null;
      })
      .addCase(deleteCandidateNote.fulfilled, (state, action) => {
        state.isMutating = false;
        state.list = state.list.filter((note) => note.id !== action.payload);
        state.count -= 1;
      })
      .addCase(deleteCandidateNote.rejected, (state, action) => {
        state.isMutating = false;
        state.mutationError = action.payload as string;
      });
  },
});

export const { clearNotes, clearMutationError } = candidateNotesSlice.actions;
export default candidateNotesSlice.reducer;