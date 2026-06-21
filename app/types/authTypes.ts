// ============================================================
// AUTH TYPES — Aligned with Trainova .NET Backend Authentication
// Source: Swagger /api/Authentication/*
// ============================================================

// ============================================================
// GENERIC API WRAPPER (shared with backend)
// ============================================================

export interface ApiResponse<T> {
  data: T;
  message: string;
  statusCode: number;
  userId: string;
  ipAddress: string;
  durationOfServiceInMilliseconds: number;
  count: number | null;
  totalCount: number | null;
  valueType?: string;
  arriveAt?: string;
  responseTime?: string;
}

// ============================================================
// AUTHENTICATION —  /api/Authentication/*
// ============================================================

/** POST /api/Authentication/login */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login response data.
 * The API returns the JWT token as a plain string inside the generic ApiResponse wrapper.
 * User info is extracted from JWT claims, but the API also echoes them back.
 */
export interface LoginResponseData {
  token: string;
  email?: string;
  name?: string;
  role?: string;
}

/** POST /api/Authentication/Token/{type} */
export type TokenType = "passwordReset" | "emailConfirmation" | string;

/**
 * POST /api/Authentication/Token/{type}
 * Body is a plain string (the user's email).
 * Returns ApiResponse with a token string.
 */
export interface TokenRequestParams {
  type: TokenType;
}

/** PUT /api/Authentication/resetpassword */
export interface PasswordResetRequest {
  newPassword: string;
  token: string;
  email: string;
}

// ============================================================
// USER SESSION
// ============================================================

export interface UserSession {
  token: string;
  email: string;
  fullName: string;
  showName: string;
  role: string;
  userId: string;
  teamId: string | null;
}

export interface AuthState {
  user: UserSession | null;
  isAuthenticated: boolean;
  isSystemAdmin: boolean;
  isAssistantCoach: boolean;
  isLoading: boolean;
}

// ============================================================
// PERMISSIONS
// ============================================================

export type AppRole =
  | "SystemAdmin"
  | "AssistantCoach"
  | "HeadCoach"
  | "FitnessCoach"
  | "Doctor"
  | "Analyst"
  | "Scouting"
  | "Player";

export const ROLE_HIERARCHY: Record<AppRole, number> = {
  SystemAdmin: 100,
  AssistantCoach: 80,
  HeadCoach: 70,
  Doctor: 60,
  FitnessCoach: 50,
  Analyst: 40,
  Scouting: 30,
  Player: 10,
};

export const MODULE_PERMISSIONS: Record<string, AppRole[]> = {
  "/assistant-coach": ["SystemAdmin", "AssistantCoach", "Analyst", "HeadCoach"],
  "/head-coach": ["SystemAdmin", "HeadCoach"],
  "/fitness": ["SystemAdmin", "FitnessCoach"],
  "/medical": ["SystemAdmin", "Doctor", "HeadCoach"],
  "/player": ["SystemAdmin", "Player"],
  "/video-analysis": ["SystemAdmin", "Analyst", "HeadCoach", "AssistantCoach"],
};

// ============================================================
// PROFILE MANAGEMENT —  /api/Profile/*
// ============================================================

/** GET /api/Profile response item */
export interface Profile {
  id: string;
  showName: string;
  fullName: string;
  email: string;
  isActive: boolean;
  photoPath: string | null;
  tShirtName: string;
  playerNumber: number;
  performanceLevel: number;
  currentMainPosition: number;
  otherAvailablePositions: number;
  medicalStatus: string;
  dateOfEnrolment: string;
  createdAt: string;
}

/** POST /api/Profile/PlayerProfiles */
export interface CreatePlayerProfileRequest {
  showName: string;
  fullName: string;
  photoPath?: string;
  password: string;
  email: string;
  playerNumber: number;
  tShirtName: string;
  medicalStatus: "Fit" | "Injured";
  currentMainPosition: number;
  otherAvailablePositions?: number;
  performanceLevel?: number;
  dateOfEnrolment?: string;
}

/** POST /api/Profile/TeamStaffProfiles */
export interface CreateTeamStaffProfileRequest {
  showName: string;
  fullName: string;
  photoPath?: string;
  password: string;
  email: string;
  insuranceFilesLink?: string;
  contractFilesLink?: string;
  role: TeamStaffRole;
}

export type TeamStaffRole =
  | "FitnessCoach"
  | "Doctor"
  | "Analyst"
  | "Staff";

export const TEAM_STAFF_ROLES: TeamStaffRole[] = [
  "FitnessCoach",
  "Doctor",
  "Analyst",
  "Staff",
];

export const ROLE_REDIRECTS: Record<string, string> = {
  SystemAdmin: "/medical",
  HeadCoach: "/head-coach",
  AssistantCoach: "/assistant-coach",
  FitnessCoach: "/fitness",
  Doctor: "/medical",
  Analyst: "/assistant-coach",
  Scouting: "/assistant-coach/players",
  Player: "/player",
};
