"use client";

import { useRouter } from "next/navigation";

export default function QuickActions() {
  const router = useRouter();

  const actions = [
    { label: "Players", desc: "View squad profiles & ratings", href: "/assistant-coach/players", color: "emerald" },
    { label: "Match Log", desc: "Browse match history & stats", href: "/assistant-coach/match-log", color: "blue" },
    { label: "Tactical Review", desc: "Deep dive into match analysis", href: "/assistant-coach/tactical-review", color: "purple" },
    { label: "Season Trends", desc: "Track performance evolution", href: "/assistant-coach/season-trends", color: "yellow" },
    { label: "Head-to-Head", desc: "Compare player performances", href: "/assistant-coach/head-to-head", color: "orange" },
    { label: "Club Users", desc: "Manage squad & staff accounts", href: "/assistant-coach/users", color: "red" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => router.push(action.href)}
          className={`bg-cardbg border border-borderc rounded-xl p-4 text-left hover:bg-secondarybg transition-colors group`}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 bg-${action.color}-500/15 group-hover:bg-${action.color}-500/25 transition-colors`}>
            <span className={`text-sm font-bold text-${action.color}-400`}>
              {action.label === "Players" ? "👥" : action.label === "Match Log" ? "📋" : action.label === "Tactical Review" ? "🎯" : action.label === "Season Trends" ? "📈" : action.label === "Head-to-Head" ? "⚔️" : "👤"}
            </span>
          </div>
          <div className="text-sm font-bold text-primarytx">{action.label}</div>
          <div className="text-[11px] text-mutedtx mt-0.5">{action.desc}</div>
        </button>
      ))}
    </div>
  );
}
