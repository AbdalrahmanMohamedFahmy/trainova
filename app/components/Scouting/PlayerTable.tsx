"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useAppSelector } from "../../../hooks/redux"; // ظبط الباث
import {
  CandidateStatus,
  Position,
  PositionLabels,
  hasStatus,
} from "../../../features/candidate/candidates/candidates.types"; // ظبط الباث

const AGE_RANGES = [
  { label: "All Ages", min: 0, max: 999 },
  { label: "Under 21", min: 0, max: 20 },
  { label: "21–25", min: 21, max: 25 },
  { label: "26–30", min: 26, max: 30 },
  { label: "Over 30", min: 31, max: 999 },
];

const STATUS_PRIORITY: { flag: CandidateStatus; label: string; dot: string }[] = [
  { flag: CandidateStatus.Signed, label: "Signed", dot: "bg-blue-500" },
  { flag: CandidateStatus.Shortlisted, label: "Shortlisted", dot: "bg-green-500" },
  { flag: CandidateStatus.OnTrial, label: "On Trial", dot: "bg-green-500" },
  { flag: CandidateStatus.Watched, label: "Watched", dot: "bg-yellow-500" },
  { flag: CandidateStatus.Rejected, label: "Rejected", dot: "bg-red-500" },
];

const STATUS_FILTERS = ["All", "Shortlisted", "On Trial", "Watched", "Rejected", "Signed"];

function getPrimaryStatus(status: number) {
  return STATUS_PRIORITY.find((s) => hasStatus(status, s.flag)) ?? null;
}

function getPositionLabel(position: number): string {
  return PositionLabels[position as Position] ?? "—";
}

function getPositionColor(position: number): string {
  if (position === Position.GK) return "bg-orange-500/15 text-orange-400";
  if ([Position.CB, Position.LB, Position.RB].includes(position))
    return "bg-blue-500/15 text-blue-400";
  if ([Position.CDM, Position.CM, Position.CAM].includes(position))
    return "bg-green-500/15 text-green-400";
  if ([Position.RW, Position.LW, Position.ST].includes(position))
    return "bg-red-500/15 text-red-400";
  return "bg-gray-800 text-gray-400";
}

export default function PlayerTable() {
  const { list, isLoading, error } = useAppSelector((state) => state.candidates);

  const [search, setSearch] = useState("");
  const [position, setPosition] = useState<number | "All Positions">("All Positions");
  const [ageRange, setAgeRange] = useState(AGE_RANGES[0].label);
  const [club, setClub] = useState("All Clubs");
  const [statusFilter, setStatusFilter] = useState("All");

  const positions = useMemo(
    () => Array.from(new Set(list.map((c) => c.position))).sort((a, b) => a - b),
    [list],
  );
  const clubs = useMemo(
    () => Array.from(new Set(list.map((c) => c.currentTeamName))).sort(),
    [list],
  );

  const filteredCandidates = useMemo(() => {
    const q = search.trim().toLowerCase();
    const range = AGE_RANGES.find((r) => r.label === ageRange) ?? AGE_RANGES[0];

    return list
      .filter((c) => {
        const matchesSearch =
          q === "" ||
          c.fullName.toLowerCase().includes(q) ||
          c.currentTeamName.toLowerCase().includes(q) ||
          c.nationality.toLowerCase().includes(q);

        const matchesPosition = position === "All Positions" || c.position === position;
        const matchesClub = club === "All Clubs" || c.currentTeamName === club;
        const matchesAge = c.age >= range.min && c.age <= range.max;

        const matchesStatus =
          statusFilter === "All" ||
          STATUS_PRIORITY.some(
            (s) => s.label === statusFilter && hasStatus(c.status, s.flag),
          );

        return matchesSearch && matchesPosition && matchesClub && matchesAge && matchesStatus;
      })
      .sort((a, b) => b.scoutRating - a.scoutRating);
  }, [list, search, position, ageRange, club, statusFilter]);

  const hasActiveFilters =
    search ||
    position !== "All Positions" ||
    ageRange !== "All Ages" ||
    club !== "All Clubs" ||
    statusFilter !== "All";

  return (
    <>
      {/* SEARCH & FILTERS */}
      <div className="mb-2 flex items-center gap-3">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players by name, club, or nationality..."
            className="w-full rounded-lg border border-gray-800 bg-gray-900 py-2.5 pl-9 pr-3 text-[13px] text-white outline-none focus:border-green-400"
          />
        </div>
        <select
          value={position}
          onChange={(e) =>
            setPosition(e.target.value === "All Positions" ? "All Positions" : Number(e.target.value))
          }
          className="cursor-pointer rounded-lg border border-gray-800 bg-gray-900 px-3 py-2.5 text-[13px] text-gray-300 outline-none"
        >
          <option value="All Positions">All Positions</option>
          {positions.map((p) => (
            <option key={p} value={p}>
              {getPositionLabel(p)}
            </option>
          ))}
        </select>
        <select
          value={ageRange}
          onChange={(e) => setAgeRange(e.target.value)}
          className="cursor-pointer rounded-lg border border-gray-800 bg-gray-900 px-3 py-2.5 text-[13px] text-gray-300 outline-none"
        >
          {AGE_RANGES.map((r) => (
            <option key={r.label} value={r.label}>
              {r.label}
            </option>
          ))}
        </select>
        <select
          value={club}
          onChange={(e) => setClub(e.target.value)}
          className="cursor-pointer rounded-lg border border-gray-800 bg-gray-900 px-3 py-2.5 text-[13px] text-gray-300 outline-none"
        >
          <option>All Clubs</option>
          {clubs.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {hasActiveFilters && (
          <button
            onClick={() => {
              setSearch("");
              setPosition("All Positions");
              setAgeRange("All Ages");
              setClub("All Clubs");
              setStatusFilter("All");
            }}
            className="whitespace-nowrap rounded-lg border border-gray-800 px-3 py-2.5 text-[13px] text-gray-400 hover:border-green-400 hover:text-green-400"
          >
            Clear
          </button>
        )}
      </div>

      {/* STATUS PILLS */}
      <div className="mb-5 flex items-center gap-2">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
              statusFilter === s
                ? "border-green-400 bg-green-500/15 text-green-400"
                : "border-gray-800 text-gray-400 hover:bg-gray-800"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="mb-6 overflow-x-auto rounded-xl border border-gray-800 bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-800 px-5 py-4">
          <span className="text-[15px] font-semibold text-white">Candidate Players</span>
          <span className="text-[11px] text-gray-400">
            {filteredCandidates.length} players found
          </span>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {["Player", "Position", "Age", "Club", "Rating", "Market Value", "Status", ""].map(
                (h) => (
                  <th
                    key={h}
                    className="border-b border-gray-800 px-3 py-2.5 text-left text-[11px] font-medium uppercase tracking-wide text-gray-400"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-[13px] text-gray-400">
                  جاري تحميل اللاعبين...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-[13px] text-red-400">
                  {error}
                </td>
              </tr>
            ) : filteredCandidates.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-[13px] text-gray-400">
                  No players match these filters.
                </td>
              </tr>
            ) : (
              filteredCandidates.slice(0, 5).map((c) => {
                const primaryStatus = getPrimaryStatus(c.status);
                return (
                  <tr
                    key={c.id}
                    className="border-b border-gray-800 last:border-0 hover:bg-gray-800/40"
                  >
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-3">
                        <div>
                          <div className="text-[13px] font-semibold text-white">{c.fullName}</div>
                          <div className="text-[11px] text-gray-400">
                            {c.currentTeamName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${getPositionColor(
                          c.position,
                        )}`}
                      >
                        {getPositionLabel(c.position)}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-gray-300">{c.age}</td>
                    <td className="px-3 py-3.5 text-gray-300">{c.currentTeamName}</td>
                    <td className="px-3 py-3.5">
                      <span className="text-sm font-bold text-green-400">{c.scoutRating}</span>
                    </td>
                    <td className="px-3 py-3.5 text-gray-300">
                      {c.marketValue ? `€${(c.marketValue / 1_000_000).toFixed(1)}M` : "—"}
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-300">
                        <span
                          className={`h-[7px] w-[7px] rounded-full ${
                            primaryStatus?.dot ?? "bg-gray-500"
                          }`}
                        />
                        {primaryStatus?.label ?? "New"}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <Link
                        href={`/scouting/candidates?id=${c.id}`}
                        className="inline-block rounded-md border border-gray-800 px-3 py-1 text-xs text-green-400 hover:border-green-400 hover:bg-green-500/15"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}