import { motion } from "framer-motion";
import { getFootageStatusColor, getFootageStatusBg } from "../utils";

interface FitnessStatusBadgeProps {
  ratio: number | null | undefined;
}

export default function FitnessStatusBadge({ ratio }: FitnessStatusBadgeProps) {
  const color = getFootageStatusColor(ratio);
  const bg = getFootageStatusBg(ratio);

  const label =
    ratio === null || ratio === undefined
      ? "No Data"
      : ratio <= 0.8
        ? "Low"
        : ratio <= 1.0
          ? "Normal"
          : ratio <= 1.3
            ? "Elevated"
            : "High";

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${color} ${bg}`}
    >
      {label}
    </motion.span>
  );
}
