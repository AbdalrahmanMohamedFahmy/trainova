import { axiosInstance } from "../axiosInstances/axiosInstance";
import type { ApiResponse } from "@/app/types/medicalTypes";
import type {
  Candidate,
  CreateCandidateRequest,
  UpdateCandidateRequest,
  CandidateQueryParams,
  UpdateCandidateStatusRequest,
  CandidateMatch,
  CreateCandidateMatchRequest,
  CandidateSeasonStatistics,
  CreateCandidateSeasonStatisticsRequest,
  CandidateNote,
  CandidateOverview,
} from "@/app/types/scoutingTypes";

// ============================================================
// CANDIDATES
// ============================================================

export const getCandidates = async (
  params?: CandidateQueryParams
): Promise<Candidate[]> => {
  const res = await axiosInstance.get<ApiResponse<Candidate[]>>("/Profiles/Candidates", { params });
  return res.data.data;
};

export const getCandidate = async (id: string): Promise<Candidate[]> => {
  const res = await axiosInstance.get<ApiResponse<Candidate[]>>(`/Profiles/Candidates`,{params:{CandidateId:id}});
  return res.data.data;
};

export const createCandidate = async (data: CreateCandidateRequest): Promise<Candidate> => {
  const res = await axiosInstance.post<ApiResponse<Candidate>>("/Profiles/Candidates", data, {
    headers: { "X-Idempotency-Key": crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}` },
  });
  return res.data.data;
};

export const updateCandidate = async (
  id: string,
  data: UpdateCandidateRequest
): Promise<Candidate> => {
  const res = await axiosInstance.put<ApiResponse<Candidate>>(`/Profiles/Candidates/${id}`, data);
  return res.data.data;
};

export const deleteCandidate = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/Profiles/Candidates/${id}`);
};

export const updateCandidateStatus = async (
  id: string,
  data: UpdateCandidateStatusRequest
): Promise<void> => {
  await axiosInstance.post(`/Profiles/Candidates/${id}/status`, data);
};

// ============================================================
// OVERVIEW
// ============================================================

export const getCandidateOverview = async (
  params?: CandidateQueryParams
): Promise<CandidateOverview> => {
  const res = await axiosInstance.get<ApiResponse<CandidateOverview>>(
    "/Profiles/Candidates/overview",
    { params }
  );
  return res.data.data;
};

// ============================================================
// NOTES
// ============================================================

export const getCandidateNotes = async (
  id: string,
  pageNumber = 0,
  pageSize = 50
): Promise<CandidateNote[]> => {
  const res = await axiosInstance.get<ApiResponse<CandidateNote[]>>(
    `/Profiles/Candidates/${id}/notes`,
    { params: { pageNumber, pageSize } }
  );
  return res.data.data;
};

export const createCandidateNote = async (
  id: string,
  data: { text: string }
): Promise<void> => {
  await axiosInstance.post(`/Profiles/Candidates/${id}/notes`, data);
};

export const deleteCandidateNote = async (
  id: string,
  noteId: string
): Promise<void> => {
  await axiosInstance.delete(`/Profiles/Candidates/${id}/notes/${noteId}`);
};

// ============================================================
// MATCHES
// ============================================================

export const getCandidateMatches = async (
  candidateId: string,
  pageNumber = 0,
  pageSize = 50
): Promise<CandidateMatch[]> => {
  const res = await axiosInstance.get<ApiResponse<CandidateMatch[]>>(
    `/Profiles/Candidates/${candidateId}/matches`,
    { params: { pageNumber, pageSize } }
  );
  return res.data.data;
};

export const createCandidateMatch = async (
  candidateId: string,
  data: CreateCandidateMatchRequest
): Promise<void> => {
  await axiosInstance.post(`/Profiles/Candidates/${candidateId}/matches`, data);
};

export const deleteCandidateMatch = async (
  candidateId: string,
  matchId: string
): Promise<void> => {
  await axiosInstance.delete(`/Profiles/Candidates/${candidateId}/matches/${matchId}`);
};

// ============================================================
// SEASON STATISTICS
// ============================================================

export const getCandidateSeasonStatistics = async (
  candidateId: string
): Promise<CandidateSeasonStatistics[]> => {
  const res = await axiosInstance.get<ApiResponse<CandidateSeasonStatistics[]>>(
    `/Profiles/Candidates/${candidateId}/season-statistics`
  );
  return res.data.data;
};

export const createCandidateSeasonStatistics = async (
  candidateId: string,
  data: CreateCandidateSeasonStatisticsRequest
): Promise<void> => {
  await axiosInstance.post(`/Profiles/Candidates/${candidateId}/season-statistics`, data);
};

export const deleteCandidateSeasonStatistics = async (
  candidateId: string,
  seasonId: string
): Promise<void> => {
  await axiosInstance.delete(`/Profiles/Candidates/${candidateId}/season-statistics/${seasonId}`);
};
