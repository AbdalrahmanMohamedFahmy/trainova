import type { LoadStatus, MedicalStatus } from "./enums";

export interface FitnessPlayerStatus {
  playerId: string;
  playerName: string;
  playerNumber: number;
  currentMainPosition: number;
  medicalStatus: MedicalStatus;
  calculatedCapacity: number | null;
  overriddenCapacity: number | null;
  progressFromLastTest: number | null;
  sprintsCount: number;
  durationInMinutes: number;
  playerCalculatedLoad: number | null;
  overriddenLoad: number | null;
  loadRatioFromLastSession: number | null;
  footageLoadToCapacityRatio: number | null;
  footageStatus: LoadStatus | null;
  totalDistance: number | null;
  latestSessionDate: string | null;
  latestTestDate: string | null;
}

export interface FitnessAnalyticsResponse {
  players: FitnessPlayerStatus[];
}

export interface FitnessAnalyticsParams {
  SearchName?: string;
  Position?: number;
  FootageStatus?: string;
}

export interface FitnessGroup {
  filteredPosition: number;
  playersFitnessData: FitnessPlayerStatus[];
}

export type PositionLabelMap = Record<number, string>;
