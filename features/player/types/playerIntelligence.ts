import type {
  MedicalAnalyticsResponse,
  MedicalAnalyticsParams,
  SquadHealthProfile,
  SquadHealthPositionGroup,
  PlayerInjurySummary,
} from "@/app/types/medicalTypes";

import type {
  FitnessAnalyticsResponse,
  FitnessAnalyticsParams,
  FitnessPlayerStatus,
} from "@/features/fitness/types";

import type { Profile, UserSession } from "@/app/types/authTypes";

export type {
  MedicalAnalyticsResponse,
  MedicalAnalyticsParams,
  SquadHealthProfile,
  SquadHealthPositionGroup,
  PlayerInjurySummary,
  FitnessAnalyticsResponse,
  FitnessAnalyticsParams,
  FitnessPlayerStatus,
  Profile,
};

export interface PlayerIntelligenceState {
  isPlayer: boolean;
  isStaff: boolean;
  userId: string;
  role: string;
}

export interface PlayerDetailTab {
  id: "overview" | "medical" | "fitness";
  label: string;
}
