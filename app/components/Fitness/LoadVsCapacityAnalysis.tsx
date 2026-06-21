"use client";

import { useMemo } from "react";
import { AlertTriangle, CheckCircle, AlertCircle } from "lucide-react";
import type { LoadVsCapacityPoint } from "@/app/types/fitnessTypes";

interface LoadVsCapacityAnalysisProps {
  data: LoadVsCapacityPoint[];
  isLoading: boolean;
}

function getRiskLevel(acRatio: number): {
  level: "green" | "yellow" | "red";
  label: string;
  description: string;
} {
  if (acRatio >= 0.8 && acRatio <= 1.3) {
    return {
      level: "green",
      label: "Low Risk",
      description: "Player load is well balanced with capacity",
    };
  }
  if (acRatio > 1.5 || acRatio < 0.5) {
    return {
      level: "red",
      label: "High Risk",
      description:
        acRatio > 1.5
          ? "Load significantly exceeds capacity — injury risk elevated"
          : "Load far below capacity — possible detraining",
    };
  }
  return {
    level: "yellow",
    label: "Moderate Risk",
    description: "Load is偏离 optimal range — monitor closely",
  };
}

export default function LoadVsCapacityAnalysis({
  data,
  isLoading,
}: LoadVsCapacityAnalysisProps) {
  const latest = useMemo(
    () => (data.length > 0 ? data[data.length - 1] : null),
    [data]
  );

  const trend = useMemo(() => {
    if (data.length < 3) return "stable";
    const recent = data.slice(-3);
    const avg =
      recent.reduce((s, p) => s + p.acuteChronicRatio, 0) / recent.length;
    const prev = data[data.length - 4]?.acuteChronicRatio ?? avg;
    if (avg > prev * 1.05) return "increasing";
    if (avg < prev * 0.95) return "decreasing";
    return "stable";
  }, [data]);

  if (isLoading) {
    return (
      <div className="card space-y-4">
        <header><h4>Load vs Capacity Analysis</h4></header>
        <hr />
        <div className="animate-pulse space-y-3">
          <div className="h-20 rounded-lg bg-white/5" />
          <div className="h-12 rounded-lg bg-white/5" />
        </div>
      </div>
    );
  }

  if (!latest) {
    return (
      <div className="card space-y-3">
        <header><h4>Load vs Capacity Analysis</h4></header>
        <hr />
        <p className="text-muted-foreground text-sm py-8 text-center">
          No load data available
        </p>
      </div>
    );
  }

  const risk = getRiskLevel(latest.acuteChronicRatio);

  return (
    <div className="space-y-4">
      <div className="card space-y-3">
        <header className="flex items-center gap-2">
          <h4>Current Risk Assessment</h4>
        </header>
        <hr />
        <div
          className={`rounded-xl p-4 ${
            risk.level === "green"
              ? "bg-success/10 border border-success/20"
              : risk.level === "yellow"
              ? "bg-warning/10 border border-warning/20"
              : "bg-danger/10 border border-danger/20"
          }`}
        >
          <div className="flex items-center gap-3">
            {risk.level === "green" ? (
              <CheckCircle className="h-8 w-8 text-success" />
            ) : risk.level === "yellow" ? (
              <AlertCircle className="h-8 w-8 text-warning" />
            ) : (
              <AlertTriangle className="h-8 w-8 text-danger" />
            )}
            <div>
              <p className="text-lg font-bold">{risk.label}</p>
              <p className="text-sm text-muted-foreground">
                {risk.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card space-y-3">
        <header><h4>Load Metrics</h4></header>
        <hr />
        <div className="grid grid-cols-2 gap-3">
          <div className="card-glass p-3">
            <p className="text-xs text-muted-foreground">AC Ratio</p>
            <p className="text-xl font-bold">
              {latest.acuteChronicRatio.toFixed(2)}
            </p>
          </div>
          <div className="card-glass p-3">
            <p className="text-xs text-muted-foreground">Player Load</p>
            <p className="text-xl font-bold">
              {latest.playerLoad.toFixed(1)}
            </p>
          </div>
          <div className="card-glass p-3">
            <p className="text-xs text-muted-foreground">Acute Load</p>
            <p className="text-xl font-bold">
              {latest.acuteLoad.toFixed(1)}
            </p>
          </div>
          <div className="card-glass p-3">
            <p className="text-xs text-muted-foreground">Chronic Load</p>
            <p className="text-xl font-bold">
              {latest.chronicLoad.toFixed(1)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Trend:</span>
          <span
            className={
              trend === "increasing"
                ? "text-warning"
                : trend === "decreasing"
                ? "text-info"
                : "text-muted-foreground"
            }
          >
            {trend === "increasing"
              ? "↑ Increasing"
              : trend === "decreasing"
              ? "↓ Decreasing"
              : "→ Stable"}
          </span>
        </div>
      </div>
    </div>
  );
}
