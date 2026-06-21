"use client";

import { useMemo } from "react";
import { BarChart3, Calendar, TrendingUp, Repeat } from "lucide-react";
import useGetExerciseSessions from "@/app/utils/hooks/fitnesshooks/useGetExerciseSessions";

interface ExerciseAnalyticsProps {
  exerciseId: string;
}

const INTENSITY_ORDER: Record<string, number> = {
  Low: 1,
  Med: 2,
  High: 3,
  Max: 4,
};

export default function ExerciseAnalytics({ exerciseId }: ExerciseAnalyticsProps) {
  const { data: sessions, isLoading } = useGetExerciseSessions(exerciseId);

  const analytics = useMemo(() => {
    if (!sessions?.length) return null;

    const timesUsed = sessions.length;
    const uniqueSessions = new Set(sessions.map((s) => s.sessionId)).size;
    const avgIntensity =
      sessions.reduce((sum, s) => sum + (INTENSITY_ORDER[s.intensity] ?? 0), 0) /
      sessions.length;

    const prescriptionCounts: Record<string, number> = {};
    for (const s of sessions) {
      const key = `${s.sets ?? "?"}×${s.repsOrDuration ?? "?"}${s.rounds ? ` ×${s.rounds}r` : ""}`;
      prescriptionCounts[key] = (prescriptionCounts[key] ?? 0) + 1;
    }
    const mostCommon = Object.entries(prescriptionCounts).sort(
      (a, b) => b[1] - a[1]
    )[0];

    return {
      timesUsed,
      uniqueSessions,
      avgIntensity,
      mostCommonPrescription: mostCommon?.[0] ?? "—",
      mostCommonCount: mostCommon?.[1] ?? 0,
    };
  }, [sessions]);

  if (isLoading) {
    return (
      <div className="space-y-3">
        <h5 className="text-sm font-semibold text-muted-foreground">Analytics</h5>
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse h-16 rounded-lg bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  if (!analytics) {
    return null;
  }

  const items = [
    {
      label: "Times Used",
      value: analytics.timesUsed,
      icon: BarChart3,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Sessions Included In",
      value: analytics.uniqueSessions,
      icon: Calendar,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Avg Intensity",
      value: `${analytics.avgIntensity.toFixed(1)}/4`,
      icon: TrendingUp,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      label: "Common Prescription",
      value: analytics.mostCommonPrescription,
      subtitle: `${analytics.mostCommonCount} time${analytics.mostCommonCount > 1 ? "s" : ""}`,
      icon: Repeat,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div>
      <h5 className="text-sm font-semibold text-muted-foreground mb-3">
        Analytics
      </h5>
      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.label} className="card-glass p-3 space-y-1">
            <item.icon className={`h-4 w-4 ${item.color}`} />
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="font-semibold text-sm">{item.value}</p>
            {"subtitle" in item && item.subtitle && (
              <p className="text-[10px] text-muted-foreground">{item.subtitle}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
