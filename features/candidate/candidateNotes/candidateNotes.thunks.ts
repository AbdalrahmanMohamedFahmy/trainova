import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "@/lib/axios";
import type {
  CandidateNote,
  FetchNotesParams,
  AddNotePayload,
  DeleteNotePayload,
} from "./candidateNotes.types";

// ============================================================
// THUNKS
// ============================================================

// GET /api/profiles/candidates/{id}/notes
export const fetchCandidateNotes = createAsyncThunk(
  "candidateNotes/fetchAll",
  async ({ candidateId, pageNumber = 0, pageSize = 50 }: FetchNotesParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/profiles/candidates/${candidateId}/notes`,
        { params: { pageNumber, pageSize } }
      );
      return {
        data: response.data.data as CandidateNote[],
        count: response.data.count as number,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في تحميل الملاحظات"
      );
    }
  }
);

// POST /api/profiles/candidates/{id}/notes
export const addCandidateNote = createAsyncThunk(
  "candidateNotes/add",
  async ({ candidateId, text }: AddNotePayload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `/api/profiles/candidates/${candidateId}/notes`,
        { text }
      );
      // الـ API بيرجع الـ noteId الجديد في data.data
      return {
        id: response.data.data as string,
        text,
        createdAt: new Date().toISOString(),
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في إضافة الملاحظة"
      );
    }
  }
);

// DELETE /api/profiles/candidates/{id}/notes/{noteId}
export const deleteCandidateNote = createAsyncThunk(
  "candidateNotes/delete",
  async ({ candidateId, noteId }: DeleteNotePayload, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(
        `/api/profiles/candidates/${candidateId}/notes/${noteId}`
      );
      return noteId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في حذف الملاحظة"
      );
    }
  }
);