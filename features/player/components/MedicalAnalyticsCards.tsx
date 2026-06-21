import { motion } from "framer-motion";
import { Users, Heart, Activity, AlertTriangle } from "lucide-react";
import { calculateInjuryRate, calculateAvailabilityPercentage } from "../utils";

interface MedicalAnalyticsCardsProps {
  general: {
    totalPlayers: number;
    totalInjured: number;
    totalHealthy: number;
  };
  severity?: {
    minor: number;
    moderate: number;
    severe: number;
  };
  isLoading?: boolean;
}

function SkeletonMetric() {
  return (
    <div className="card-glass p-4 space-y-2">
      <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
      <div className="h-7 w-20 bg-white/5 rounded animate-pulse" />
      <div className="h-3 w-24 bg-white/5 rounded animate-pulse" />
    </div>
  );
}

export default function MedicalAnalyticsCards({
  general,
  severity,
  isLoading,
}: MedicalAnalyticsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonMetric key={i} />
        ))}
      </div>
    );
  }

  const injuryRate = calculateInjuryRate(general.totalPlayers, general.totalInjured);
  const availability = calculateAvailabilityPercentage(general.totalPlayers, general.totalInjured);

  const cards = [
    {
      icon: Users,
      label: "Total Players",
      value: general.totalPlayers,
      sub: `${general.totalHealthy} healthy · ${general.totalInjured} injured`,
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      icon: Heart,
      label: "Availability",
      value: `${availability}%`,
      sub: `${general.totalHealthy} players fit`,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      icon: AlertTriangle,
      label: "Injury Rate",
      value: `${injuryRate}%`,
      sub: `${general.totalInjured} currently injured`,
      color: general.totalInjured > 0 ? "text-danger" : "text-success",
      bg: general.totalInjured > 0 ? "bg-danger/10" : "bg-success/10",
    },
    {
      icon: Activity,
      label: "Active Injuries",
      value: severity
        ? severity.minor + severity.moderate + severity.severe
        : general.totalInjured,
      sub: severity
        ? `${severity.minor} minor · ${severity.moderate} moderate · ${severity.severe} severe`
        : "No severity data",
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
          className="card-glass p-4 space-y-2"
        >
          <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{card.label}</p>
            <p className="text-2xl font-bold text-primarytx">{card.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{card.sub}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
