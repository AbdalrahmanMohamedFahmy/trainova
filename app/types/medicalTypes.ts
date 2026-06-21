// ============================================================
// MEDICAL TYPES — Aligned with Trainova .NET Backend API
// Source: Swagger /api/Injury, /api/PlayerInjury, /api/Profile,
//         /api/RecoveryPlanPhases, /api/PhysicalCapacityTests
// ============================================================

// ============================================================
// ENUMS (mirror the server-side enums exactly)
// ============================================================

/** Flags enum — a player can hold multiple positions (bitwise OR) */
export enum PositionFlag {
  GK  = 1,
  CB  = 2,
  LB  = 4,
  RB  = 8,
  CDM = 16,
  CM  = 32,
  CAM = 64,
  RW  = 128,
  LW  = 256,
  ST  = 512,
}

/** Friendly label for display */
export const PositionLabel: Record<number, string> = {
  [PositionFlag.GK]:  "GK",
  [PositionFlag.CB]:  "CB",
  [PositionFlag.LB]:  "LB",
  [PositionFlag.RB]:  "RB",
  [PositionFlag.CDM]: "CDM",
  [PositionFlag.CM]:  "CM",
  [PositionFlag.CAM]: "CAM",
  [PositionFlag.RW]:  "RW",
  [PositionFlag.LW]:  "LW",
  [PositionFlag.ST]:  "ST",
};

/** InjuryStatus from API — tracks where a player-injury stands */
export type InjuryStatus = "InHealing" | "InRecovery" | "Ended";

/** PlayerMedicalStatus from API — the player's overall health */
export type PlayerMedicalStatus = "Fit" | "Injured";

/** Severity sent to POST/PUT (server stores as "1"/"2"/"3") */
export type InjurySeverity = "Mild" | "Medium" | "Severe";

/** BodyPart enum from server */
export type BodyPart =
  | "HeadAndNeck"
  | "ChestAndTorso"
  | "LeftArm"
  | "RightArm"
  | "LeftLeg"
  | "RightLeg"
  | "RightAnkle"
  | "LeftAnkle"
  | "Quadriceps";

/** InjuryCause enum from server */
export type InjuryCause =
  | "Training"
  | "Match"
  | "OverUse"
  | "Collision"
  | "Unknown";

/** InjuryType enum from server */
export type InjuryType =
  | "Muscular"
  | "Bone"
  | "Joint"
  | "Ligament"
  | "Other";

// ============================================================
// GENERIC API WRAPPER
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
// INJURY MASTER DATA  —  /api/Injury
// ============================================================

/** Matches exactly what GET /api/Injury returns */
export interface Injury {
  id: string;
  name: string;
  description: string;
  injuryType: InjuryType;
  averageRecoveryTimeInDayes: number;
  playerInjuries: unknown[];
  lastUpdate: string | null;
  createdBy: string;
  createdAt: string;
  domainEvents: unknown[];
}

/** Payload for POST /api/Injury  &  PUT /api/Injury/{id} */
export interface UpsertInjuryDto {
  name: string;
  description: string;
  injuryType: InjuryType;
  averageRecoveryTimeInDayes: number;
}

// ============================================================
// PLAYER INJURY  —  /api/PlayerInjury
// ============================================================

/** Single record returned by GET /api/PlayerInjury & trend */
export interface PlayerInjury {
  playerInjuryId: string;
  playerInjuryCreatedAt: string;
  playerInjuryCreatedBy: string;
  playerId: string;
  playerNumber: number;
  tShirtName: string;
  playerMedicalStatus: PlayerMedicalStatus;
  dateOfEnrolment: string;
  userShowName: string;
  userFullName: string;
  userEmail: string;
  playerPhotoUrl: string | null;
  injuryId: string;
  injuryName: string;
  injuryDescription: string;
  injuryType: InjuryType;
  averageRecoveryTimeInDayes: number;
  status: InjuryStatus;
  severtiyGrade: string;        // "1" | "2" | "3"
  cause: InjuryCause;
  bodyPart: BodyPart;
  notes: string;
  happendAt: string;
  expectedReturnDate: string;
  returnedAt: string | null;
  isNew: boolean;
  recoveryPlanPhases: RecoveryPlanPhase[] | null;
  recoveryPlanPhasesCount: number;
}

/** Payload for POST /api/PlayerInjury */
export interface CreatePlayerInjuryDto {
  injuryId: string;
  playerId: string;
  status: InjuryStatus;
  happendAt: string;
  cause: InjuryCause;
  severtiyGrade: InjurySeverity;
  bodyPart: BodyPart;
  notes: string;
  isNew: boolean;
  expectedReturnDate: string;
}

/** Payload for PUT /api/PlayerInjury/{id} */
export interface UpdatePlayerInjuryDto {
  status: InjuryStatus;
  happendAt: string;
  cause: InjuryCause;
  severtiyGrade: InjurySeverity;
  bodyPart: BodyPart;
  notes: string;
  isNew: boolean;
  newStatus: InjuryStatus;
  returnedAt: string | null;
  expectedReturnDate: string;
}

/** Paged query params for GET /api/PlayerInjury */
export interface PlayerInjuryQueryParams {
  PlayerId?: string;
  InjuryId?: string;
  Status?: InjuryStatus;
  Cause?: InjuryCause;
  IsNew?: boolean;
  HappendBefore?: string;
  HappendAfter?: string;
  ExpectedReturnBefore?: string;
  ExpectedReturnAfter?: string;
  ReturnedBefore?: string;
  ReturnedAfter?: string;
  SortColumn?: string;
  SortDirection?: "asc" | "desc";
  Page?: number;
  PageSize?: number;
}

// ============================================================
// PLAYER INJURY — Aggregates & Stats
// ============================================================

/** Response from GET /api/PlayerInjury/CountOver */
export interface CountOverResponse {
  currentlyInjuredCount: number;
  activeInHealing: number;
  activeInHealingIncrease: number;
  recoveredEnded: number;
  recoveredEndedIncrease: number;
  inRecovery: number;
  inRecoveryIncrease: number;
  newInjuries: number;
  newInjuriesIncrease: number;
  notNewInjuries: number;
  notNewInjuriesIncrease: number;
  totalMonitoredCases: number;
  totalMonitoredIncrease: number;
}

/** Response from GET /api/PlayerInjury/trend */
export interface TrendResponse {
  playerInjuries: PlayerInjury[];
  totalPlayerInjuries: number;
  monthsInjuries: { month: string; count: number }[];
  monthsInjuriesCount: number;
}

// ============================================================
// PROFILE  —  /api/Profile  &  /api/Profile/MedicalAnalytics
// ============================================================

/** Matches GET /api/Profile response item */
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
  currentMainPosition: PositionFlag;
  otherAvailablePositions: PositionFlag;
  medicalStatus: PlayerMedicalStatus;
  dateOfEnrolment: string;
  createdAt: string;
}

/** Matches the embedded injury inside a SquadHealthProfile */
export interface PlayerInjurySummary {
  playerInjuryId: string;
  injuryStatus: InjuryStatus;
  cause: InjuryCause;
  severtiyGrade: number;           // 1 | 2 | 3
  bodyPart: BodyPart;
  notes: string;
  isNew: boolean;
  happendAt: string;
  returnedAt: string | null;
  expectedReturnDate: string;
  injuryId: string;
  injuryName: string;
  averageRecoveryTimeInDayes: number;
  injuryDescription: string;
  injuryType: InjuryType;
  progressPercentage: number;
}

/** Matches each item in squadHealthProfiles[] */
export interface SquadHealthProfile {
  playerId: string;
  showName: string;
  fullName: string;
  photoPath: string | null;
  email: string;
  playerNumber: number;
  tShirtName: string;
  playerMedicalStatus: PlayerMedicalStatus;
  currentMainPosition: PositionFlag;
  otherAvailablePositions: PositionFlag;
  performanceLevel: number;
  dateOfEnrolment: string;
  injuries: PlayerInjurySummary[];
}

/** Position group wrapper returned by the API */
export interface SquadHealthPositionGroup {
  position: number;
  players: SquadHealthProfile[];
  count: number;
}

/** Full response from GET /api/Profile/MedicalAnalytics */
export interface MedicalAnalyticsResponse {
  squadHealthProfiles: SquadHealthPositionGroup[];
  general: {
    totalPlayers: number;
    totalInjured: number;
    totalHealthy: number;
    totalIsNew: number;
    totalIsNotNew: number;
  };
  severity: {
    minor: number;
    moderate: number;
    severe: number;
  };
  status: {
    inHealing: number;
    inRecovery: number;
    ended: number;
  };
  cause: {
    training: number;
    match: number;
    overUse: number;
    collision: number;
    unknown: number;
  };
  type: {
    muscular: number;
    bone: number;
    joint: number;
    ligament: number;
    other: number;
  };
}

/** Params for GET /api/Profile/MedicalAnalytics */
export interface MedicalAnalyticsParams {
  Position?: PositionFlag;
  InjuryStatus?: InjuryStatus;
  SeverityGrade?: InjurySeverity;
  SearchName?: string;
}

/** Params for GET /api/Profile */
export interface ProfileQueryParams {
  playerId?: string;
  SearchTerm?: string;
  PerformanceLevel?: number;
  IsActive?: boolean;
  MainPositionFilter?: PositionFlag;
  OtherPositionFilter?: PositionFlag;
  DateFrom?: string;
  DateTo?: string;
  MedicalStatus?: PlayerMedicalStatus;
  PageNumber?: number;
  PageSize?: number;
  SortColumn?: string;
  SortDirection?: "asc" | "desc";
}

// ============================================================
// RECOVERY PLAN PHASES  —  /api/RecoveryPlanPhases
// ============================================================

/** Matches the server-side RecoveryPlanPhase entity */
export interface RecoveryPlanPhase {
  id: string;
  playerInjuryId: string;
  name: string;
  description: string;
  durationInDays: number;
  activities: string[];
  order: number;
  status: string;
  createdAt: string;
}

/** Payload for POST /api/RecoveryPlanPhases */
export interface CreateRecoveryPlanPhaseDto {
  playerInjuryId: string;
  name: string;
  description: string;
  durationInDays: number;
  activities: string[];
}

/** Payload for PUT /api/RecoveryPlanPhases/{id} */
export interface UpdateRecoveryPlanPhaseDto {
  name: string;
  description: string;
  durationInDays: number;
  activities: string[];
}

/** Payload for PATCH /api/RecoveryPlanPhases/{playerInjuryId}/Resort */
export interface ResortPhasesDto {
  newOrders: number[];
}

// ============================================================
// PLAN  —  /api/Plan
// ============================================================

export type PlanState = "Draft" | "Active" | "Completed" | "Cancelled";

export interface CreatePlanDto {
  planName: string;
  planGoal: string;
  accessPolicyId: string;
  planState: PlanState;
  startDate: string;
  endDate: string;
  userIds: string[];
}

export interface UpdatePlanDto {
  planName: string;
  planGoal: string;
  planState: PlanState;
  startDate: string;
  endDate: string;
}

// ============================================================
// PHYSICAL CAPACITY TESTS  —  /api/PhysicalCapacityTests
// ============================================================

export interface CreatePhysicalCapacityTestDto {
  // Fields depend on server — placeholder for future
  playerId: string;
  testType: string;
  value: number;
  unit: string;
  date: string;
}

// ============================================================
// UI HELPERS — NOT from the API (used by components)
// ============================================================

export interface SquadStats {
  title: string;
  value: string | number;
  color?: string;
}
