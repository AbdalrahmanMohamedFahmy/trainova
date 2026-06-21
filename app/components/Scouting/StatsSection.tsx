// StatsSection.tsx
"use client";

import { useAppSelector } from "../../../hooks/redux";
import { hasStatus, CandidateStatus } from "../../../features/candidate/candidates/candidates.types";

type BadgeColor = "green" | "blue" | "yellow" | "red";

const badgeStyles: Record<BadgeColor, string> = {
  green: "bg-green-500/15 text-green-400",
  blue: "bg-blue-500/15 text-blue-400",
  yellow: "bg-yellow-500/15 text-yellow-400",
  red: "bg-red-500/15 text-red-400",
};

export default function StatsSection() {
  const { list, totalCount } = useAppSelector((state) => state.candidates);

  // ---- حساب الأرقام لايف من الليستة الحالية ----
  const shortlistedCount = list.filter((c) =>
    hasStatus(c.status, CandidateStatus.Shortlisted)
  ).length;

  const onTrialCount = list.filter((c) =>
    hasStatus(c.status, CandidateStatus.OnTrial)
  ).length;

  const signedCount = list.filter((c) =>
    hasStatus(c.status, CandidateStatus.Signed)
  ).length;

  const watchedCount = list.filter((c) =>
    hasStatus(c.status, CandidateStatus.Watched)
  ).length;

  // ---- شكل الكاردز ----
  const stats: {
    label: string;
    badge: string;
    badgeColor: BadgeColor;
    value: number;
    sub: string;
  }[] = [
    {
      label: "Total Candidates",
      badge: "Active",
      badgeColor: "blue",
      value: totalCount,
      sub: `${list.length} loaded`,
    },
    {
      label: "Shortlisted",
      badge: "Priority",
      badgeColor: "green",
      value: shortlistedCount,
      sub: `${onTrialCount} on trial currently`,
    },
    {
      label: "Watched",
      badge: "Monitoring",
      badgeColor: "yellow",
      value: watchedCount,
      sub: "players under observation",
    },
    {
      label: "Players Signed",
      badge: "Confirmed",
      badgeColor: "green",
      value: signedCount,
      sub: `${onTrialCount} on trial currently`,
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-gray-800 bg-gray-900 p-[18px]"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-gray-400">{s.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeStyles[s.badgeColor]}`}
            >
              {s.badge}
            </span>
          </div>
          <div className="text-[28px] font-bold leading-none text-white">{s.value}</div>
          <div className="mt-1.5 text-[11px] text-gray-400">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}