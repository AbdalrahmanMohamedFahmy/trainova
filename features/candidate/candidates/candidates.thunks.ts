import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "@/lib/axios";
import type {
  CandidatesFilters,
  CreateCandidatePayload,
  UpdateStatusPayload,
} from "./candidates.types";

// ============================================================
// THUNKS
// ============================================================

// GET /api/profiles/candidates
export const fetchCandidates = createAsyncThunk(
  "candidates/fetchCandidates",
  async (filters: CandidatesFilters, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/profiles/candidates", {
        params: {
          CandidateId: filters.candidateId,
          CurrentTeamName: filters.currentTeamName,
          MinAge: filters.minAge,
          MaxAge: filters.maxAge,
          SearchTerm: filters.searchTerm,
          Position: filters.position,
          Status: filters.status,
          DateFrom: filters.dateFrom,
          DateTo: filters.dateTo,
          // PageNumber و PageSize متشالين مؤقتًا - الباك إند بيرمي
          // NullReferenceException في ApiController.Success<T> لما بيستقبلهم
          // (راجع CandidateController.cs line 27 / ApiController.cs line 68)
          // TODO: رجّعهم لما الباك إند يتصلح
          SortColumn: filters.sortColumn,
          SortDirection: filters.sortDirection,
        },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في تحميل بيانات اللاعبين"
      );
    }
  }
);

// POST /api/profiles/candidates
export const createCandidate = createAsyncThunk(
  "candidates/createCandidate",
  async (payload: CreateCandidatePayload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/api/profiles/candidates",
        payload
      );
      // مهم: الباك إند بيرجع id بس (string)، مش الكانديدت كامل.
      // فبنركّب id + الحقول الموجودة في Candidate بس مش موجودة في
      // CreateCandidatePayload (isOnTrial, notesSnippet) مع نفس الـ payload
      // اللي بعتناه، عشان نقدر نضيفه في القائمة فورًا من غير ما نعمل refetch.
      return {
        id: response.data.data as string,
        status: 0,
        isOnTrial: false,
        notesSnippet: null,
        ...payload,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في إضافة اللاعب"
      );
    }
  }
);

// POST /api/profiles/candidates/{id}/status
export const updateCandidateStatus = createAsyncThunk(
  "candidates/updateCandidateStatus",
  async ({ id, status, add }: UpdateStatusPayload, { rejectWithValue }) => {
    try {
      await axiosInstance.post(`/api/profiles/candidates/${id}/status`, {
        status,
        add,
      });
      return { id, status, add };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في تحديث حالة اللاعب"
      );
    }
  }
);

// DELETE /api/profiles/candidates/{id}
export const deleteCandidate = createAsyncThunk(
  "candidates/deleteCandidate",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `/api/profiles/candidates/${id}`
      );
      if (!response.data.data) {
        return rejectWithValue("فشل في حذف اللاعب");
      }
      return id;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في حذف اللاعب"
      );
    }
  }
);