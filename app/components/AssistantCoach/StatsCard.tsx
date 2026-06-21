import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
  severity?: "success" | "warning" | "danger" | "info";
  isLoading?: boolean;
};

const trendSymbol = { up: "↑", down: "↓", neutral: "→" } as const;
const trendColor = {
  up: "text-success",
  down: "text-danger",
  neutral: "text-mutedtx",
} as const;

const severityBorder = {
  success: "border-success/20",
  warning: "border-warning/20",
  danger: "border-danger/20",
  info: "border-info/20",
} as const;

export default function StatsCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  severity,
  isLoading,
}: Props) {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-4 space-y-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-16" />
        {subtitle && <Skeleton className="h-3 w-32" />}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-4 transition-all hover:shadow-md",
        severity && severityBorder[severity]
      )}
    >
      <div className="flex items-start justify-between">
        <p className="text-sm text-mutedtx">{title}</p>
        {icon && <span className="text-mutedtx">{icon}</span>}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <h2 className="text-2xl font-bold text-primarytx">{value}</h2>
        {trend && (
          <span className={cn("text-sm font-medium", trendColor[trend])}>
            {trendSymbol[trend]}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-1 text-xs text-mutedtx">{subtitle}</p>
      )}
    </div>
  );
}
