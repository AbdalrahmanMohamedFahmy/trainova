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

export interface LoadVsCapacityPoint {
  date: string;
  playerLoad: number;
  capacity: number;
  acuteLoad: number;
  chronicLoad: number;
  acuteChronicRatio: number;
}
