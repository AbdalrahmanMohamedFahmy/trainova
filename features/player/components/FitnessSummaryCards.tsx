import { motion } from "framer-motion";
import { Activity, Zap, Gauge, MapPin, Timer, Repeat } from "lucide-react";
import FitnessStatusBadge from "./FitnessStatusBadge";

interface FitnessSummaryCardsProps {
  fitness: {
    calculatedCapacity: number | null;
    playerCalculatedLoad: number | null;
    loadRatioFromLastSession: number | null;
    footageLoadToCapacityRatio: number | null;
    totalDistance: number | null;
    sprintsCount: number;
    durationInMinutes: number;
  } | null;
  isLoading?: boolean;
}

function SkeletonMetric() {
  return (
    <div className="card-glass p-4 space-y-2">
      <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
      <div className="h-7 w-20 bg-white/5 rounded animate-pulse" />
    </div>
  );
}

export default function FitnessSummaryCards({ fitness, isLoading }: FitnessSummaryCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonMetric key={i} />
        ))}
      </div>
    );
  }

  if (!fitness) {
    return (
      <div className="card-glass p-6 text-center text-muted-foreground text-sm">
        No fitness data available
      </div>
    );
  }

  const cards = [
    {
      icon: Gauge,
      label: "Calculated Capacity",
      value: fitness.calculatedCapacity ?? "—",
      unit: "",
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      icon: Activity,
      label: "Current Load",
      value: fitness.playerCalculatedLoad ?? "—",
      unit: "",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: Zap,
      label: "Load Ratio",
      value: fitness.loadRatioFromLastSession?.toFixed(2) ?? "—",
      unit: "",
      color: "text-warning",
      bg: "bg-warning/10",
      badge: <FitnessStatusBadge ratio={fitness.footageLoadToCapacityRatio} />,
    },
    {
      icon: MapPin,
      label: "Total Distance",
      value: fitness.totalDistance != null ? `${(fitness.totalDistance / 1000).toFixed(1)}` : "—",
      unit: "km",
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      icon: Repeat,
      label: "Sprint Count",
      value: fitness.sprintsCount,
      unit: "",
      color: "text-danger",
      bg: "bg-danger/10",
    },
    {
      icon: Timer,
      label: "Session Duration",
      value: fitness.durationInMinutes,
      unit: "min",
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
          className="card-glass p-4 space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
            {card.badge && <div className="shrink-0">{card.badge}</div>}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{card.label}</p>
            <p className="text-2xl font-bold text-primarytx">
              {card.value}{card.unit && <span className="text-sm font-normal text-muted-foreground ml-0.5">{card.unit}</span>}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
