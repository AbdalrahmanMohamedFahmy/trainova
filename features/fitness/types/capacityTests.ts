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

export interface CapacityOverTimePoint {
  date: string;
  value: number;
  metric: string;
}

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
