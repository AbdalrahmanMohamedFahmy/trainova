import { Star } from "lucide-react";

export function Badge({
  children,
  color = "green",
}: {
  children: React.ReactNode;
  color?: "green" | "blue" | "yellow" | "red";
}) {
  const map = {
    green: "bg-accent-dim text-accent",
    blue: "bg-blue-dim text-blue",
    yellow: "bg-yellow-dim text-yellow",
    red: "bg-red-dim text-red",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${map[color]}`}>
      {children}
    </span>
  );
}

export function PositionBadge({ position }: { position: string }) {
  const map: Record<string, string> = {
    GK: "bg-orange/15 text-orange",
    CB: "bg-blue-dim text-blue",
    RB: "bg-blue-dim text-blue",
    LB: "bg-blue-dim text-blue",
    CM: "bg-accent-dim text-accent",
    DM: "bg-accent-dim text-accent",
    AM: "bg-accent-dim text-accent",
    RW: "bg-red-dim text-red",
    LW: "bg-red-dim text-red",
    ST: "bg-red-dim text-red",
  };
  return (
    <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${map[position] ?? "bg-bg-hover text-text-secondary"}`}>
      {position}
    </span>
  );
}

export function StarRating({ stars }: { stars: number }) {
  return (
    <span className="inline-flex gap-0.5 text-yellow">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          fill={i < stars ? "currentColor" : "none"}
          className={i < stars ? "text-yellow" : "text-text-muted"}
        />
      ))}
    </span>
  );
}

const skillColor: Record<string, string> = {
  accent: "bg-accent",
  blue: "bg-blue",
  purple: "bg-purple",
  yellow: "bg-yellow",
  red: "bg-red",
};

export function SkillBar({
  label,
  value,
  colorClass = "accent",
}: {
  label: string;
  value: number;
  colorClass?: string;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-text-secondary">
        <span>{label}</span>
        <span className="font-semibold text-text-primary">{value}</span>
      </div>
      <div className="h-[5px] overflow-hidden rounded-full bg-border">
        <div
          className={`h-full rounded-full ${skillColor[colorClass] ?? "bg-accent"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function StatusDot({ status }: { status: string }) {
  const map: Record<string, string> = {
    Shortlisted: "bg-accent",
    "On Trial": "bg-accent",
    Watched: "bg-yellow",
    Rejected: "bg-red",
  };
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span className={`h-[7px] w-[7px] rounded-full ${map[status] ?? "bg-text-muted"}`} />
      {status}
    </span>
  );
}

export function Avatar({
  initials,
  from,
  to,
  size = 36,
}: {
  initials: string;
  from: string;
  to: string;
  size?: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
    >
      {initials}
    </div>
  );
}

export function Button({
  children,
  variant = "secondary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
}) {
  const base =
    "flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium transition-colors";
  const variants = {
    primary: "bg-accent text-bg-primary hover:bg-accent-hover",
    secondary:
      "bg-transparent text-text-secondary border border-border hover:bg-bg-hover hover:text-text-primary",
    danger: "bg-transparent text-red border border-red/30 hover:bg-red-dim",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function SectionDivider({ title }: { title: string }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <h3 className="whitespace-nowrap text-[15px] font-semibold">{title}</h3>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
