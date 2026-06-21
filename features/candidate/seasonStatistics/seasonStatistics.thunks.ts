import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "@/lib/axios";
import type {
  FetchSeasonStatisticsParams,
  AddSeasonStatisticPayload,
  DeleteSeasonStatisticPayload,
  SeasonStatistic,
} from "./seasonStatistics.types";

// ============================================================
// THUNKS
// ============================================================

export const fetchCandidateSeasonStatistics = createAsyncThunk(
  "candidateSeasonStatistics/fetchAll",
  async ({ candidateId }: FetchSeasonStatisticsParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/profiles/candidates/${candidateId}/season-statistics`
      );
      return {
        candidateId,
        data: response.data.data as SeasonStatistic[],
        count: response.data.count as number,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في تحميل إحصائيات الموسم"
      );
    }
  }
);

export const addCandidateSeasonStatistic = createAsyncThunk(
  "candidateSeasonStatistics/add",
  async ({ candidateId, ...body }: AddSeasonStatisticPayload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `/api/profiles/candidates/${candidateId}/season-statistics`,
        body
      );
      return {
        id: response.data.data as string,
        candidateId,
        ...body,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في إضافة إحصائية الموسم"
      );
    }
  }
);

export const deleteCandidateSeasonStatistic = createAsyncThunk(
  "candidateSeasonStatistics/delete",
  async ({ candidateId, seasonId }: DeleteSeasonStatisticPayload, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(
        `/api/profiles/candidates/${candidateId}/season-statistics/${seasonId}`
      );
      return seasonId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "فشل في حذف إحصائية الموسم"
      );
    }
  }
);