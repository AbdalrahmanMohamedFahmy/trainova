"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { CapacityOverTimePoint } from "@/app/types/fitnessTypes";

interface PlayerCapacityProfileProps {
  data: CapacityOverTimePoint[];
  isLoading: boolean;
}

const METRIC_LABELS: Record<string, string> = {
  maximumOxygenConsumption: "VO₂ Max",
  yoYoIntermittentRecoveryLevel1Distance: "Yo-Yo IR1",
  yoYoIntermittentRecoveryLevel2Distance: "Yo-Yo IR2",
  time10Meters: "10m Sprint",
  time30Meters: "30m Sprint",
  countermovementJumpHeight: "CMJ",
  reactiveStrengthIndex: "RSI",
};

const METRIC_COLORS: Record<string, string> = {
  maximumOxygenConsumption: "#3b82f6",
  yoYoIntermittentRecoveryLevel1Distance: "#8b5cf6",
  time10Meters: "#22c55e",
  time30Meters: "#eab308",
  countermovementJumpHeight: "#f97316",
  reactiveStrengthIndex: "#ef4444",
};

const CATEGORY_GROUPS: Record<string, { label: string; metrics: string[] }> = {
  endurance: {
    label: "Endurance",
    metrics: ["maximumOxygenConsumption", "yoYoIntermittentRecoveryLevel1Distance"],
  },
  speed: {
    label: "Speed",
    metrics: ["time10Meters", "time30Meters"],
  },
  power: {
    label: "Power",
    metrics: ["countermovementJumpHeight"],
  },
  elastic: {
    label: "Elastic Strength",
    metrics: ["reactiveStrengthIndex"],
  },
};

export default function PlayerCapacityProfile({
  data,
  isLoading,
}: PlayerCapacityProfileProps) {
  const groupedByCategory = useMemo(() => {
    const result: Record<string, CapacityOverTimePoint[]> = {};
    for (const [key, group] of Object.entries(CATEGORY_GROUPS)) {
      result[key] = data.filter((p) => group.metrics.includes(p.metric));
    }
    return result;
  }, [data]);

  const chartDataByMetric = useMemo(() => {
    const grouped: Record<string, { date: string; value: number }[]> = {};
    for (const point of data) {
      if (!grouped[point.metric]) grouped[point.metric] = [];
      grouped[point.metric].push({ date: point.date, value: point.value });
    }
    for (const metric of Object.keys(grouped)) {
      grouped[metric].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    }
    return grouped;
  }, [data]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card animate-pulse h-48" />
        ))}
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="card text-center py-8">
        <p className="text-muted-foreground">No capacity data available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(CATEGORY_GROUPS).map(([key, group]) => {
        const points = groupedByCategory[key];
        if (!points?.length) return null;

        const latestValues = points.reduce<Record<string, number>>((acc, p) => {
          acc[p.metric] = p.value;
          return acc;
        }, {});

        return (
          <div key={key} className="card space-y-3">
            <header>
              <h4>{group.label}</h4>
            </header>
            <hr />
            <div className="grid grid-cols-2 gap-2">
              {group.metrics.map((metric) => {
                const latest = chartDataByMetric[metric]?.slice(-1)[0];
                const first = chartDataByMetric[metric]?.[0];
                const best = chartDataByMetric[metric]?.reduce(
                  (max, p) => (p.value > max.value ? p : max),
                  chartDataByMetric[metric]?.[0]
                );
                const change =
                  latest && first
                    ? ((latest.value - first.value) / first.value) * 100
                    : 0;

                return (
                  <div key={metric} className="card-glass p-3">
                    <p className="text-xs text-muted-foreground">
                      {METRIC_LABELS[metric] ?? metric}
                    </p>
                    <p className="text-lg font-bold">
                      {latest?.value.toFixed(1) ?? "—"}
                    </p>
                    <div className="flex justify-between text-[10px] mt-1">
                      <span className="text-muted-foreground">
                        Best: {best?.value.toFixed(1) ?? "—"}
                      </span>
                      <span
                        className={
                          change >= 0 ? "text-success" : "text-danger"
                        }
                      >
                        {change >= 0 ? "+" : ""}
                        {change.toFixed(1)}%
                      </span>
                    </div>
                    {chartDataByMetric[metric]?.length > 1 && (
                      <div className="h-12 mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartDataByMetric[metric]}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="rgba(255,255,255,0.05)"
                            />
                            <XAxis
                              dataKey="date"
                              hide
                            />
                            <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
                            <Tooltip
                              contentStyle={{
                                background: "var(--cardbg)",
                                border: "1px solid var(--border)",
                                borderRadius: "8px",
                                fontSize: "11px",
                              }}
                              labelFormatter={(v) => new Date(v).toLocaleDateString()}
                            />
                            <Line
                              type="monotone"
                              dataKey="value"
                              stroke={METRIC_COLORS[metric] ?? "#888"}
                              strokeWidth={2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
