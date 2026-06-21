"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import React from "react";

// ─────────────────────────────
// Animation Variants
// ─────────────────────────────

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: "easeOut" } },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

export const cardHover = {
  rest: { scale: 1, boxShadow: "var(--shadow-sm, 0 1px 3px rgba(0,0,0,0.1))" },
  hover: { scale: 1.02, boxShadow: "var(--shadow-md, 0 4px 12px rgba(0,0,0,0.15))", transition: { duration: 0.2, ease: "easeOut" } },
};

// ─────────────────────────────
// Wrapper Components
// ─────────────────────────────

type MotionPageProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
};

export function MotionPage({ children, ...props }: MotionPageProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      {...props}
    >
      {children}
    </motion.div>
  );
}

type MotionCardProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
};

export function MotionCard({ children, ...props }: MotionCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="card"
      {...props}
    >
      {children}
    </motion.div>
  );
}

type MotionDivProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
};

export function MotionDiv({ children, ...props }: MotionDivProps) {
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" {...props}>
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className, ...props }: HTMLMotionProps<"div"> & { children: React.ReactNode }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────
// MotionCounter — animates number changes
// ─────────────────────────────

type MotionCounterProps = {
  value: number;
  duration?: number;
  className?: string;
};

export function MotionCounter({ value, duration = 0.4, className }: MotionCounterProps) {
  const [display, setDisplay] = React.useState(value);
  const prev = React.useRef(value);

  React.useEffect(() => {
    if (prev.current === value) return;
    const start = prev.current;
    const diff = value - start;
    const startTime = performance.now();
    prev.current = value;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      setDisplay(start + diff * progress);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, duration]);

  return <span className={className}>{display.toFixed(0)}</span>;
}

// ─────────────────────────────
// Skeleton Components
// ─────────────────────────────

export function SkeletonCard({ count = 1 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card animate-pulse space-y-3">
          <div className="h-10 w-10 rounded-full bg-white/5" />
          <div className="h-5 w-24 rounded bg-white/5" />
          <div className="h-3 w-32 rounded bg-white/5" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="border-b border-white/10 p-3">
        <div className="flex gap-4">
          {Array.from({ length: cols }).map((_, i) => (
            <div key={i} className="h-4 flex-1 rounded bg-white/5" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="border-b border-white/5 p-3">
          <div className="flex gap-4">
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="h-4 flex-1 rounded bg-white/5" style={{ opacity: 1 - c * 0.15 }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonDetail() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-64 rounded bg-white/5" />
      <div className="h-4 w-96 rounded bg-white/5" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card h-32" />
        <div className="card h-32" />
      </div>
      <div className="card h-48" />
    </div>
  );
}

// ─────────────────────────────
// Professional Empty State
// ─────────────────────────────

type EmptyStateProps = {
  icon?: React.ReactNode;
  title: string;
  message: string;
  action?: { label: string; onClick: () => void };
};

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="card text-center py-16 flex flex-col items-center gap-4"
    >
      {icon && <div className="text-muted-foreground/40 mb-2">{icon}</div>}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm">{message}</p>
      {action && (
        <button onClick={action.onClick} className="btn-primary mt-2">
          {action.label}
        </button>
      )}
    </motion.div>
  );
}
