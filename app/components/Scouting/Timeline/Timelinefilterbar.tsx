"use client";

import { Search } from "lucide-react";
import { ALL_MONTHS, ALL_PLAYERS } from "../../../components/Scouting/Timeline/timeline-utils";
import type { Candidate } from "@/features/candidate/candidates";

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  monthFilter: string;
  onMonthChange: (v: string) => void;
  months: string[]; // قايمة الشهور الموجودة فعليًا في بيانات التايملاين (جايه من الأب)
  playerFilter: string;
  onPlayerChange: (v: string) => void;
  candidates: Candidate[]; // ⬅️ جاي من useActiveCandidate في page.tsx، مش بيتعمل fetch هنا
}

export default function TimelineFilterBar({
  search,
  onSearchChange,
  monthFilter,
  onMonthChange,
  months,
  playerFilter,
  onPlayerChange,
  candidates,
}: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <div className="relative min-w-[220px] flex-1">
        <Search
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search timeline..."
          className="w-full rounded-lg border border-gray-700 bg-slate-800 py-2 pl-8 pr-3 text-[13px] text-gray-200 outline-none focus:border-green-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {[ALL_MONTHS, ...months].map((m) => (
          <button
            key={m}
            onClick={() => onMonthChange(m)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              monthFilter === m
                ? "border-green-500 bg-green-500/10 text-green-400"
                : "border-gray-700 text-gray-400 hover:bg-slate-700"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <select
        value={playerFilter}
        onChange={(e) => onPlayerChange(e.target.value)}
        className="rounded-lg border border-gray-700 bg-slate-800 px-3 py-2 text-[13px] text-gray-200 outline-none focus:border-green-500"
      >
        <option value={ALL_PLAYERS}>{ALL_PLAYERS}</option>
        {candidates.map((c) => (
          <option key={c.id} value={c.id}>
            {c.fullName}
          </option>
        ))}
      </select>
    </div>
  );
}