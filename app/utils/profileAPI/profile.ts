import { axiosInstance } from "../axiosInstances/axiosInstance";
import type {
  ApiResponse,
  Profile,
  CreatePlayerProfileRequest,
  CreateTeamStaffProfileRequest,
} from "@/app/types/authTypes";

// ============================================================
// GET ALL PROFILES (players & staff)
// GET /api/Profile
// ============================================================

export const getProfiles = async (
  params?: {
    SearchTerm?: string;
    IsActive?: boolean;
    PageNumber?: number;
    PageSize?: number;
  }
): Promise<Profile[]> => {
  const res = await axiosInstance.get<ApiResponse<Profile[]>>("/Profile", {
    params,
  });
  return res.data.data;
};

// ============================================================
// CREATE PLAYER
// POST /api/Profile/PlayerProfiles
// ============================================================

export const createPlayerProfile = async (
  data: CreatePlayerProfileRequest
): Promise<Profile> => {
  const res = await axiosInstance.post<ApiResponse<Profile>>(
    "/Profile/PlayerProfiles",
    data
  );
  return res.data.data;
};

// ============================================================
// CREATE TEAM STAFF (FitnessCoach, Medical, Analyst, Staff)
// POST /api/Profile/TeamStaffProfiles
// ============================================================

export const createTeamStaffProfile = async (
  data: CreateTeamStaffProfileRequest
): Promise<Profile> => {
  const res = await axiosInstance.post<ApiResponse<Profile>>(
    "/Profile/TeamStaffProfiles",
    data
  );
  return res.data.data;
};
