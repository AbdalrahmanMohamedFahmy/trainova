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
import type { LoadVsCapacityPoint } from "@/app/types/fitnessTypes";

interface WorkloadTrendChartProps {
  data: LoadVsCapacityPoint[];
  isLoading: boolean;
  playerName?: string;
}

export default function WorkloadTrendChart({
  data,
  isLoading,
  playerName,
}: WorkloadTrendChartProps) {
  const chartData = useMemo(
    () =>
      [...data]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map((p) => ({
          date: p.date,
          "Player Load": p.playerLoad,
          Capacity: p.capacity,
          "AC Ratio": p.acuteChronicRatio,
        })),
    [data]
  );

  if (isLoading) {
    return (
      <div className="card space-y-4">
        <header>
          <h4>Workload Trend</h4>
          <p className="text-sm text-muted-foreground">Player load vs capacity timeline</p>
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
          <h4>Workload Trend</h4>
          <p className="text-sm text-muted-foreground">Player load vs capacity timeline</p>
        </header>
        <hr />
        <p className="text-muted-foreground text-sm py-12 text-center">
          No workload data available
          {playerName ? ` for ${playerName}` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="card space-y-4">
      <header>
        <h4>Workload Trend</h4>
        <p className="text-sm text-muted-foreground">
          Player load vs capacity timeline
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
            <Line
              type="monotone"
              dataKey="Player Load"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="Capacity"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
