export { FITNESS_QUERY_KEYS } from "./queryKeys";

export const EXERCISE_TYPES = ["Repetitions", "Duration", "Bodyweight", "Explosive"] as const;

export const EXERCISE_CATEGORIES = [
  "Strength",
  "Cardio",
  "Flexibility",
  "Balance",
  "Plyometric",
  "Functional",
] as const;

export const EXERCISE_INTENSITIES = ["Low", "Med", "High", "Max"] as const;

export const PLAN_STATES = ["Draft", "Active", "Suspended"] as const;

export const LOAD_STATUSES = ["Low", "Normal", "Elevated", "High"] as const;

export const RISK_THRESHOLDS = {
  acRatioLow: 0.8,
  acRatioHigh: 1.3,
  acRatioCriticalLow: 0.5,
  acRatioCriticalHigh: 1.5,
} as const;

export const METRIC_LABELS: Record<string, string> = {
  maximumOxygenConsumption: "VO₂ Max",
  yoYoIntermittentRecoveryLevel1Distance: "Yo-Yo L1",
  yoYoIntermittentRecoveryLevel2Distance: "Yo-Yo L2",
  time10Meters: "Sprint 10m",
  time30Meters: "Sprint 30m",
  countermovementJumpHeight: "CMJ",
  reactiveStrengthIndex: "RSI",
};

export const METRIC_COLORS: Record<string, string> = {
  maximumOxygenConsumption: "#3b82f6",
  yoYoIntermittentRecoveryLevel1Distance: "#8b5cf6",
  time10Meters: "#22c55e",
  time30Meters: "#eab308",
  countermovementJumpHeight: "#f97316",
  reactiveStrengthIndex: "#ef4444",
};

export const LOAD_STYLE: Record<string, string> = {
  Low: "text-info bg-info/12",
  Normal: "text-success bg-success/12",
  Elevated: "text-warning bg-warning/12",
  High: "text-danger bg-danger/12",
};

export const PLAN_STATE_COLORS: Record<string, string> = {
  Draft: "badge badge-secondary",
  Active: "badge badge-success",
  Suspended: "badge badge-warning",
};

export const INTENSITY_COLORS: Record<string, string> = {
  Low: "bg-muted/10 text-muted-foreground",
  Med: "bg-info/10 text-info",
  High: "bg-warning/10 text-warning",
  Max: "bg-danger/10 text-danger",
};
