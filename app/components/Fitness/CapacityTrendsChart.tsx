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
  Legend,
} from "recharts";
import type { CapacityOverTimePoint } from "@/app/types/fitnessTypes";

interface CapacityTrendsChartProps {
  data: CapacityOverTimePoint[];
  isLoading: boolean;
  playerName?: string;
}

const METRIC_LABELS: Record<string, string> = {
  maximumOxygenConsumption: "VO₂ Max",
  yoYoIntermittentRecoveryLevel1Distance: "Yo-Yo L1",
  time10Meters: "Sprint 10m",
  time30Meters: "Sprint 30m",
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

export default function CapacityTrendsChart({
  data,
  isLoading,
  playerName,
}: CapacityTrendsChartProps) {
  const chartData = useMemo(() => {
    if (!data.length) return [];
    const grouped: Record<string, Record<string, string | number>> = {};
    for (const point of data) {
      if (!grouped[point.date]) {
        grouped[point.date] = { date: point.date };
      }
      grouped[point.date][point.metric] = point.value;
    }
    return Object.values(grouped).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [data]);

  const metrics = useMemo(() => {
    const seen = new Set<string>();
    for (const point of data) {
      seen.add(point.metric);
    }
    return Array.from(seen);
  }, [data]);

  if (isLoading) {
    return (
      <div className="card space-y-4">
        <header>
          <h4>Capacity Trends</h4>
          <p className="text-sm text-muted-foreground">VO₂ Max, Speed &amp; Jump trends</p>
        </header>
        <hr />
        <div className="h-[300px] animate-pulse rounded-lg bg-white/5" />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="card space-y-4">
        <header>
          <h4>Capacity Trends</h4>
          <p className="text-sm text-muted-foreground">VO₂ Max, Speed &amp; Jump trends</p>
        </header>
        <hr />
        <p className="text-muted-foreground text-sm py-12 text-center">
          No capacity trend data available
          {playerName ? ` for ${playerName}` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="card space-y-4">
      <header>
        <h4>Capacity Trends</h4>
        <p className="text-sm text-muted-foreground">
          VO₂ Max, Speed &amp; Jump trends
          {playerName ? ` — ${playerName}` : ""}
        </p>
      </header>
      <hr />
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--mutedtx)", fontSize: 11 }}
              tickFormatter={(v) => new Date(v).toLocaleDateString()}
            />
            <YAxis tick={{ fill: "var(--mutedtx)", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: "var(--cardbg)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            />
            <Legend />
            {metrics.map((metric) => (
              <Line
                key={metric}
                type="monotone"
                dataKey={metric}
                stroke={METRIC_COLORS[metric] ?? "#888"}
                name={METRIC_LABELS[metric] ?? metric}
                strokeWidth={2}
                dot={{ r: 3 }}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
