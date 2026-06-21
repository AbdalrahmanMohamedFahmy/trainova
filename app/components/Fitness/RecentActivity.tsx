"use client";

import { Calendar, Dumbbell, BarChart3 } from "lucide-react";
import Link from "next/link";
import type { TrainingSession, PhysicalCapacityTest } from "@/app/types/fitnessTypes";

interface RecentActivityProps {
  sessions: TrainingSession[] | undefined;
  tests: PhysicalCapacityTest[] | undefined;
  sessionsLoading: boolean;
  testsLoading: boolean;
}

export default function RecentActivity({
  sessions,
  tests,
  sessionsLoading,
  testsLoading,
}: RecentActivityProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="card space-y-4">
        <header className="flex justify-between items-center">
          <div>
            <h4>Latest Sessions</h4>
            <p className="text-sm text-muted-foreground">Most recent training sessions</p>
          </div>
          <Link
            href="/fitness/training-plans"
            className="text-sm text-info hover:underline"
          >
            View All
          </Link>
        </header>
        <hr />
        {sessionsLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse h-16 rounded-lg bg-white/5" />
            ))}
          </div>
        ) : !sessions || sessions.length === 0 ? (
          <p className="text-muted-foreground text-sm py-8 text-center">
            No sessions recorded
          </p>
        ) : (
          <div className="space-y-2">
            {sessions.slice(0, 5).map((s) => (
              <div
                key={s.id}
                className="card-glass p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-info/10 text-info">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{s.sessionName}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.willHappenAt
                        ? new Date(s.willHappenAt).toLocaleDateString()
                        : "—"}
                      {s.place ? ` · ${s.place}` : ""}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    s.planState === "Active"
                      ? "bg-success/10 text-success"
                      : s.planState === "Draft"
                      ? "bg-warning/10 text-warning"
                      : "bg-muted/10 text-muted-foreground"
                  }`}
                >
                  {s.planState}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card space-y-4">
        <header className="flex justify-between items-center">
          <div>
            <h4>Latest Capacity Tests</h4>
            <p className="text-sm text-muted-foreground">Recent physical capacity test results</p>
          </div>
        </header>
        <hr />
        {testsLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse h-16 rounded-lg bg-white/5" />
            ))}
          </div>
        ) : !tests || tests.length === 0 ? (
          <p className="text-muted-foreground text-sm py-8 text-center">
            No capacity tests recorded
          </p>
        ) : (
          <div className="space-y-2">
            {tests.slice(0, 5).map((t) => (
              <div
                key={t.id}
                className="card-glass p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Capacity Test</p>
                    <p className="text-xs text-muted-foreground">
                      {t.createdAt
                        ? new Date(t.createdAt).toLocaleDateString()
                        : "—"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>VO₂: {t.maximumOxygenConsumption ?? "—"}</span>
                  <span>CMJ: {t.countermovementJumpHeight ?? "—"}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
