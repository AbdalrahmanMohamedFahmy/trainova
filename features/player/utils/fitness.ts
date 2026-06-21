import { LOAD_TO_CAPACITY_THRESHOLDS } from "../constants";

export function getFootageStatusColor(ratio: number | null | undefined): string {
  if (ratio === null || ratio === undefined) return "text-muted-foreground";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.low) return "text-success";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.normal) return "text-info";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.elevated) return "text-warning";
  return "text-danger";
}

export function getFootageStatusBg(ratio: number | null | undefined): string {
  if (ratio === null || ratio === undefined) return "bg-muted/10";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.low) return "bg-success/10";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.normal) return "bg-info/10";
  if (ratio <= LOAD_TO_CAPACITY_THRESHOLDS.elevated) return "bg-warning/10";
  return "bg-danger/10";
}
