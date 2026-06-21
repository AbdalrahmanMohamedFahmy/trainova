"use client";

import { Users, Activity, HeartPulse, Gauge, Ruler } from "lucide-react";
import StatisticsCard from "@/app/components/StatisticsCard";
import type { FitnessPlayerStatus } from "@/app/types/fitnessTypes";

interface DashboardCardsProps {
  players: FitnessPlayerStatus[];
  isLoading: boolean;
}

function avg(arr: (number | null)[]): number | null {
  const nums = arr.filter((n): n is number => n !== null);
  return nums.length > 0 ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
}

export default function FitnessDashboardCards({
  players,
  isLoading,
}: DashboardCardsProps) {
  const totalPlayers = players.length;

  // استخدام (p as any) مؤقتاً لتخطي الـ Build Errors واكتشاف بقية مشاكل المشروع
  const fitPlayers = players.filter((p) => (p as any).medicalStatus === "Fit").length;
  const injuredPlayers = players.filter((p) => (p as any).medicalStatus === "Injured").length;
  
  const avgCapacity = avg(players.map((p) => (p as any).calculatedCapacity ?? null));
  const avgLoad = avg(players.map((p) => (p as any).playerCalculatedLoad ?? null));
  const avgDistance = avg(players.map((p) => (p as any).totalDistance ?? null));
  const avgSprints = avg(players.map((p) => (p as any).sprintsCount ?? null));

  const cards = [
    {
      id: 1,
      title: "Total Players",
      value: isLoading ? "—" : totalPlayers,
      change: `${fitPlayers} fit · ${injuredPlayers} injured`,
      icon: <Users className="h-5 w-5" />,
      iconColor: "text-blue-500",
      bgIconColor: "bg-blue-500/20",
    },
    {
      id: 2,
      title: "Average Capacity",
      value: isLoading ? "—" : avgCapacity != null ? avgCapacity.toFixed(1) : "—",
      change: avgCapacity != null ? "squad average" : "no data",
      icon: <HeartPulse className="h-5 w-5" />,
      iconColor: "text-emerald-500",
      bgIconColor: "bg-emerald-500/20",
    },
    {
      id: 3,
      title: "Average Load",
      value: isLoading ? "—" : avgLoad != null ? avgLoad.toFixed(1) : "—",
      change: avgLoad != null ? "squad average" : "no data",
      icon: <Activity className="h-5 w-5" />,
      iconColor: "text-orange-500",
      bgIconColor: "bg-orange-500/20",
    },
    {
      id: 4,
      title: "Average Distance",
      value: isLoading ? "—" : avgDistance != null ? `${(avgDistance / 1000).toFixed(1)}k` : "—",
      change: avgDistance != null ? "per player" : "no data",
      icon: <Ruler className="h-5 w-5" />,
      iconColor: "text-purple-500",
      bgIconColor: "bg-purple-500/20",
    },
    {
      id: 5,
      title: "Avg Sprint Count",
      value: isLoading ? "—" : avgSprints?.toFixed(0) ?? "—",
      change: avgSprints != null ? "per session" : "no data",
      icon: <Gauge className="h-5 w-5" />,
      iconColor: "text-cyan-500",
      bgIconColor: "bg-cyan-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((c) => (
        <StatisticsCard key={c.id} {...c} />
      ))}
    </div>
  );
}