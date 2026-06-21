"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

import { useFitnessAnalytics, usePlayerLoadVsCapacityTimeline } from "@/features/fitness/hooks";
import WorkloadTrendChart from "@/app/components/Fitness/WorkloadTrendChart";
import LoadVsCapacityAnalysis from "@/app/components/Fitness/LoadVsCapacityAnalysis";
import { MotionPage, EmptyState } from "@/app/components/Motion/MotionComponents";

export default function WorkloadPage() {
  const [selectedPlayerId, setSelectedPlayerId] = useState("");

  const { data: analytics } = useFitnessAnalytics();
  const { data: loadTimeline, isLoading: timelineLoading } =
    usePlayerLoadVsCapacityTimeline(selectedPlayerId);

  const selectedPlayer = useMemo(
    () => analytics?.players?.find((p) => p.playerId === selectedPlayerId),
    [analytics, selectedPlayerId]
  );

  return (
    <MotionPage>
      <header>
        <h1>Workload Monitoring</h1>
        <p className="text-muted-foreground">Track player load, capacity, and injury risk indicators</p>
      </header>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-xs">
          <Activity className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <select
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm appearance-none"
            value={selectedPlayerId}
            onChange={(e) => setSelectedPlayerId(e.target.value)}
          >
            <option value="">Select a player...</option>
            {analytics?.players?.map((p) => (
              <option key={p.playerId} value={p.playerId}>
                {p.playerName} — {p.footageStatus ?? "No data"}
              </option>
            ))}
          </select>
        </div>
        {selectedPlayer && (
          <p className="text-sm text-muted-foreground">
            {analytics?.players?.length ?? 0} players tracked
          </p>
        )}
      </div>

      {!selectedPlayerId ? (
        <MotionPage>
          <EmptyState
            icon={<Activity className="h-12 w-12" />}
            title="Select a player"
            message="Choose a player above to view their workload analysis"
          />
        </MotionPage>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <WorkloadTrendChart
              data={loadTimeline ?? []}
              isLoading={timelineLoading}
              playerName={selectedPlayer?.playerName}
            />
          </div>
          <div>
            <LoadVsCapacityAnalysis
              data={loadTimeline ?? []}
              isLoading={timelineLoading}
            />
          </div>
        </div>
      )}
    </MotionPage>
  );
}
