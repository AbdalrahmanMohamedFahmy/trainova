export { PLAYER_QUERY_KEYS } from "./queryKeys";

export const FITNESS_STATUS_STYLES: Record<string, string> = {
  Low: "text-info bg-info/12",
  Normal: "text-success bg-success/12",
  Elevated: "text-warning bg-warning/12",
  High: "text-danger bg-danger/12",
};

export const LOAD_TO_CAPACITY_THRESHOLDS = {
  low: 0.8,
  normal: 1.0,
  elevated: 1.3,
  high: 1.5,
};
