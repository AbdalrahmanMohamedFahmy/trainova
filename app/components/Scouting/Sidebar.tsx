"use client";

import Link from "next/link";
import { Star, FileText, Eye } from "lucide-react";
import { useAppSelector } from "@/hooks/redux";
import {
  PositionLabels,
  CandidateStatus,
  hasStatus,
} from "@/features/candidate/candidates/candidates.types";

// ============================================================
// STATIC DATA (Recent Activity)
// ============================================================

const recentActivity = [
  { icon: "star", color: "green", title: "Karim Mostafa added to shortlist", time: "2 hours ago" },
  { icon: "file", color: "blue", title: "Report submitted for Youssef Adel", time: "Yesterday, 15:30" },
  { icon: "eye", color: "yellow", title: "Watched Ahmed Ramy — Ismaily vs Zamalek", time: "Jan 28, 2026" },
] as const;

const activityIconMap = {
  star: Star,
  file: FileText,
  eye: Eye,
} as const;

// ============================================================
// TOP SHORTLIST
// ============================================================

export function TopShortlist() {
  const candidates = useAppSelector((state) => state.candidates.list);

  const topShortlist = [...candidates]
    .filter((c) => hasStatus(c.status, CandidateStatus.Shortlisted))
    .sort((a, b) => b.scoutRating - a.scoutRating)
    .slice(0, 4);

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900">
      <div className="flex items-center justify-between border-b border-gray-800 px-5 py-4">
        <span className="text-[15px] font-semibold text-white">Top Shortlist</span>
        <Link href="/scouting/shortlist" className="cursor-pointer text-xs text-green-400 hover:underline">
          View All
        </Link>
      </div>
      <div className="px-5 py-2">
        {topShortlist.map((c, i) => (
          <div
            key={c.id}
            className={`flex items-center gap-3 py-3 ${
              i !== topShortlist.length - 1 ? "border-b border-gray-800" : ""
            }`}
          >
            <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-green-500/15 text-[11px] font-bold text-green-400">
              {i + 1}
            </div>

            <div className="flex-1">
              <div className="text-[13px] font-semibold text-white">{c.fullName}</div>
              <div className="text-[11px] text-gray-400">
                {PositionLabels[c.position]} • {c.currentTeamName} • {c.age} yrs
              </div>
            </div>
            <div className="text-right">
              <div className="text-base font-bold text-green-400">{c.scoutRating}</div>
              <div className="text-[10px] text-gray-400">Rating</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
// ============================================================
// RECENT ACTIVITY
// ============================================================

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900">
      <div className="border-b border-gray-800 px-5 py-4">
        <span className="text-[15px] font-semibold text-white">Recent Activity</span>
      </div>
      <div className="px-5 py-2">
        {recentActivity.map((a, i) => {
          const Icon = activityIconMap[a.icon];

          return (
            <div
              key={i}
              className={`flex gap-3 py-3 ${
                i !== recentActivity.length - 1 ? "border-b border-gray-800" : ""
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  a.color === "green"
                    ? "bg-green-500/15 text-green-400"
                    : a.color === "blue"
                    ? "bg-blue-500/15 text-blue-400"
                    : "bg-yellow-500/15 text-yellow-400"
                }`}
              >
                <Icon size={14} />
              </div>
              <div>
                <div className="text-[13px] font-medium text-white">{a.title}</div>
                <div className="mt-0.5 text-[11px] text-gray-400">{a.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}