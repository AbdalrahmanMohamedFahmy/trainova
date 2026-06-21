import { motion } from "framer-motion";

const STATUS_STYLES: Record<string, string> = {
  Fit: "bg-success/10 text-success border-success/20",
  Injured: "bg-danger/10 text-danger border-danger/20",
  InHealing: "bg-warning/10 text-warning border-warning/20",
  InRecovery: "bg-info/10 text-info border-info/20",
  Ended: "bg-muted/10 text-muted-foreground border-muted/20",
};

const STATUS_LABELS: Record<string, string> = {
  Fit: "Fit",
  Injured: "Injured",
  InHealing: "Healing",
  InRecovery: "Recovery",
  Ended: "Ended",
};

interface PlayerHealthBadgeProps {
  status: string;
}

export default function PlayerHealthBadge({ status }: PlayerHealthBadgeProps) {
  const style = STATUS_STYLES[status] ?? "bg-muted/10 text-muted-foreground";
  const label = STATUS_LABELS[status] ?? status;

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${style}`}
    >
      {label}
    </motion.span>
  );
}
