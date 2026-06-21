import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "@/lib/axios";
import {
  FetchMatchesParams,
  AddMatchPayload,
  DeleteMatchPayload,
  CandidateMatch,
} from "./matches.types";

// ============================================================
// THUNKS
// ============================================================

// GET /api/profiles/candidates/{candidateId}/matches
export const fetchCandidateMatches = createAsyncThunk(
  "candidateMatches/fetchAll",
  async (
    { candidateId, pageNumber = 0, pageSize = 50 }: FetchMatchesParams,
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/profiles/candidates/${candidateId}/matches`,
        { params: { pageNumber, pageSize } },
      );
      return {
        data: response.data.data as CandidateMatch[],
        count: response.data.count as number,
        totalCount: response.data.totalCount as number | null,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في تحميل المباريات",
      );
    }
  },
);

// POST /api/profiles/candidates/{candidateId}/matches
export const addCandidateMatch = createAsyncThunk(
  "candidateMatches/add",
  async ({ candidateId, ...body }: AddMatchPayload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `/api/profiles/candidates/${candidateId}/matches`,
        body,
      );
      return {
        id: response.data.data as string,
        candidateId,
        ...body,
        
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في إضافة المباراة",
      );
    }
  },
);

// DELETE /api/profiles/candidates/{candidateId}/matches/{matchId}
export const deleteCandidateMatch = createAsyncThunk(
  "candidateMatches/delete",
  async ({ candidateId, matchId }: DeleteMatchPayload, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(
        `/api/profiles/candidates/${candidateId}/matches/${matchId}`,
      );
      return matchId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في حذف المباراة",
      );
    }
  },
);
