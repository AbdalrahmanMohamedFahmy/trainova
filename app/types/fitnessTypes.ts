// ============================================================
// FITNESS TYPES — Aligned with Trainova .NET Backend API
// Source: Swagger /api/Exercises, /api/TrainingSession,
//         /api/FitnessSessionExercises, /api/PhysicalCapacityTests,
//         /api/SessionMovements
// ============================================================

// ============================================================
// ENUMS
// ============================================================

export type ExerciseType = "Repetitions" | "Duration" | "Bodyweight" | "Explosive";

export type ExerciseCategory =
  | "Strength"
  | "Cardio"
  | "Flexibility"
  | "Balance"
  | "Plyometric"
  | "Functional";

export type ExerciseIntensity = "Low" | "Med" | "High" | "Max";

export type PlanState = "Draft" | "Active" | "Suspended";

/** Flags enum — bitwise OR of equipment types */
export enum EquipmentRequired {
  None = 0,
  Barbell = 1,
  Dumbbell = 2,
  Kettlebell = 4,
  ResistanceBand = 8,
  Cable = 16,
  MedicineBall = 32,
  PlyoBox = 64,
  TRX = 128,
  FoamRoller = 256,
  BattleRope = 512,
  Sled = 1024,
  Rower = 2048,
}

/** Flags enum — bitwise OR of muscle groups */
export enum MuscleGroup {
  None = 0,
  Chest = 1,
  Back = 2,
  Shoulders = 4,
  Biceps = 8,
  Triceps = 16,
  Forearms = 32,
  Quadriceps = 64,
  Hamstrings = 128,
  Glutes = 256,
  Calves = 512,
  Core = 1024,
  FullBody = 2048,
}
//#region EXERCISES
// ============================================================
// EXERCISES  —  /api/Exercises
// ============================================================

export interface CreateExerciseRequest {
  name?: string | null;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration?: string | null;
  defaultRestBetweenSetsSec?: number | null;
  typicalLoad?: string | null;
  recoveryTimeHours?: number | null;
  description?: string | null;
  contraindications?: string | null;
}

export interface UpdateExerciseRequest {
  name?: string | null;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration?: string | null;
  defaultRestBetweenSetsSec?: number | null;
  description?: string | null;
  contraindications?: string | null;
}

/** Response from GET /api/Exercises */
export interface Exercise {
  id: string;
  name: string;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration: string | null;
  defaultRestBetweenSetsSec: number | null;
  typicalLoad: string | null;
  recoveryTimeHours: number | null;
  description: string | null;
  contraindications: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface ExerciseQueryParams {
  ExerciseCatagory?: ExerciseCategory;
  Search?: string;
  SortBy?: string;
  SortDir?: string;
  Page?: number;
  PageSize?: number;
}
//#endregion

//#region TRAINING SESSION  
// ============================================================
// TRAINING SESSION  —  /api/TrainingSession
// ============================================================

export interface CreateTrainingSessionRequest {
  sessionName?: string | null;
  policyId?: string | null;
  place?: string | null;
  willHappenAt?: string | null;
  planState: PlanState;
  planId?: string | null;
  userIds?: string[] | null;
}

export interface UpdateTrainingSessionRequest {
  sessionName?: string | null;
  place?: string | null;
  planState: PlanState;
  willHappenAt?: string | null;
  state: PlanState;
}

/** Response from GET /api/TrainingSession */
export interface TrainingSession {
  id: string;
  sessionName: string;
  place: string | null;
  willHappenAt: string | null;
  planState: PlanState;
  planId: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface TrainingSessionQueryParams {
  from?: string;
  to?: string;
  playerId?: string;
  includeCreateror?: boolean;
}
//#endregion

//#region FITNESS SESSION EXERCISES 
// ============================================================
// FITNESS SESSION EXERCISES  —  /api/FitnessSessionExercises
// ============================================================

export interface CreateFitnessSessionExerciseRequest {
  sessionId: string;
  exerciseId: string;
  intensity: ExerciseIntensity;
  sets?: number | null;
  repsOrDuration?: string | null;
  rounds?: number | null;
  activeTimeSec?: number | null;
  restTimeSec?: number | null;
  loadDetails?: string | null;
}

export interface UpdateFitnessSessionExerciseRequest {
  intensity: ExerciseIntensity;
  sets?: number | null;
  repsOrDuration?: string | null;
  rounds?: number | null;
  activeTimeSec?: number | null;
  restTimeSec?: number | null;
  loadDetails?: string | null;
}

/** Response from GET /api/FitnessSessionExercises */
export interface FitnessSessionExercise {
  id: string;
  sessionId: string;
  exerciseId: string;
  exerciseName: string | null;
  intensity: ExerciseIntensity;
  sets: number | null;
  repsOrDuration: string | null;
  rounds: number | null;
  activeTimeSec: number | null;
  restTimeSec: number | null;
  loadDetails: string | null;
  order: number;
  createdAt: string;
}
//#endregion

//#region PHYSICAL CAPACITY TESTS 
// ============================================================
// PHYSICAL CAPACITY TESTS  —  /api/PhysicalCapacityTests
// ============================================================

export interface CreatePhysicalCapacityTestRequest {
  playerId: string;
  maximumOxygenConsumption: number;
  yoYoIntermittentRecoveryLevel1Distance: number;
  yoYoIntermittentRecoveryLevel2Distance: number;
  time10Meters: number;
  time30Meters: number;
  countermovementJumpHeight: number;
  reactiveStrengthIndex: number;
}

export interface UpdatePhysicalCapacityTestRequest {
  maximumOxygenConsumption?: number;
  yoYoIntermittentRecoveryLevel1Distance?: number;
  yoYoIntermittentRecoveryLevel2Distance?: number;
  time10Meters?: number;
  time30Meters?: number;
  countermovementJumpHeight?: number;
  reactiveStrengthIndex?: number;
}

/** Response from GET /api/PhysicalCapacityTests/{playerId} */
export interface PhysicalCapacityTest {
  id: string;
  playerId: string;
  maximumOxygenConsumption: number;
  yoYoIntermittentRecoveryLevel1Distance: number;
  yoYoIntermittentRecoveryLevel2Distance: number;
  time10Meters: number;
  time30Meters: number;
  countermovementJumpHeight: number;
  reactiveStrengthIndex: number;
  createdAt: string;
}

export interface PhysicalCapacityTestQueryParams {
  searchName?: string;
  fromDate?: string;
  toDate?: string;
}

/** Response from GET /api/PhysicalCapacityTests/CapacityOverTime */
export interface CapacityOverTimePoint {
  date: string;
  value: number;
  metric: string;
}

/** Response from GET /api/PhysicalCapacityTests/{playerId}/PlayerFitnessMetric */
export interface PlayerFitnessMetric {
  playerId: string;
  playerName: string;
  latestVO2Max: number | null;
  latestYoYoLevel1: number | null;
  latestYoYoLevel2: number | null;
  latestSprint10m: number | null;
  latestSprint30m: number | null;
  latestCMJ: number | null;
  latestRSI: number | null;
  overallFitnessScore: number | null;
}

//#endregion
// ============================================================
// SESSION MOVEMENTS  —  /api/SessionMovements
// ============================================================

export interface CreateSessionMovementRequest {
  userAccessPolicyId: string;
  sprintsCount: number;
  durationInMinutes: number;
  walkDistance: number;
  runDistance: number;
  highSpeedRunDistance: number;
  averageSpeed: number;
  maxSpeed: number;
  peakAcceleration: number;
  playerLoad: number;
}

export interface UpdateSessionMovementRequest {
  sprintsCount?: number | null;
  durationInMinutes?: number | null;
  walkDistance?: number | null;
  runDistance?: number | null;
  highSpeedRunDistance?: number | null;
  averageSpeed?: number | null;
  maxSpeed?: number | null;
  peakAcceleration?: number | null;
}

/** Response from GET */
export interface SessionMovement {
  id: string;
  userAccessPolicyId: string;
  sprintsCount: number;
  durationInMinutes: number;
  walkDistance: number;
  runDistance: number;
  highSpeedRunDistance: number;
  averageSpeed: number;
  maxSpeed: number;
  peakAcceleration: number;
  playerLoad: number;
  createdAt: string;
}

/** Response from GET /api/SessionMovements/{playerId}/PlayerLoadVsCapacityTimeline */
export interface LoadVsCapacityPoint {
  date: string;
  playerLoad: number;
  capacity: number;
  acuteLoad: number;
  chronicLoad: number;
  acuteChronicRatio: number;
}

// ============================================================
// FITNESS ANALYTICS  —  /api/Profile/FitnessAnalytics
// ============================================================

export interface FitnessPlayerStatus {
  playerId: string;
  fullName: string;
  showName: string;
  photoPath: string | null;
  playerNumber: number;
  tShirtName: string;
  currentMainPosition: number;
  fitnessScore: number | null;
  vo2Max: number | null;
  yoYoLevel1: number | null;
  sprint10m: number | null;
  cmj: number | null;
  rsi: number | null;
  lastTestDate: string | null;
  loadStatus: "Low" | "Normal" | "Elevated" | "High" | null;
  acRatio: number | null;
}

export interface FitnessAnalyticsResponse {
  players: FitnessPlayerStatus[];
  squadAverage: {
    fitnessScore: number | null;
    vo2Max: number | null;
    yoYoLevel1: number | null;
    sprint10m: number | null;
    cmj: number | null;
    rsi: number | null;
  };
  summary: {
    totalPlayers: number;
    testedRecently: number;
    highLoad: number;
    normalLoad: number;
    lowLoad: number;
  };
}

export interface FitnessAnalyticsParams {
  SearchName?: string;
  Position?: number;
  FootageStatus?: string;
}
