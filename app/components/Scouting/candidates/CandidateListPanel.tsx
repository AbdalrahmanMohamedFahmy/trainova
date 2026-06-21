import { useState } from "react";
import { Search } from "lucide-react";
import { useAppSelector } from "@/hooks/redux";
import {
  CandidateStatus,
  PositionLabels,
  StatusLabels,
  hasStatus,
  getActiveStatuses,
  type Candidate,
} from "@/features/candidate/candidates/candidates.types";
import AddCandidateModal from "../../../components/Scouting/Adding/canditde/AddCandidateModal";

const groups: {
  label: string;
  status: CandidateStatus;
  color: string;
  icon: string;
}[] = [
  {
    label: "Shortlisted — Priority",
    status: CandidateStatus.Shortlisted,
    color: "text-yellow-400",
    icon: "⭐",
  },
  {
    label: "On Trial",
    status: CandidateStatus.OnTrial,
    color: "text-blue-400",
    icon: "🔵",
  },
  {
    label: "Watched",
    status: CandidateStatus.Watched,
    color: "text-orange-400",
    icon: "👁",
  },
  {
    label: "Rejected",
    status: CandidateStatus.Rejected,
    color: "text-red-400",
    icon: "✕",
  },
];

const FILTERS: { label: string; status: CandidateStatus | "All" }[] = [
  { label: "All", status: "All" },
  { label: "Shortlisted", status: CandidateStatus.Shortlisted },
  { label: "On Trial", status: CandidateStatus.OnTrial },
  { label: "Watched", status: CandidateStatus.Watched },
  { label: "Rejected", status: CandidateStatus.Rejected },
];

// نفس الألوان الأصلية: Shortlisted/OnTrial أخضر، Watched أصفر، Rejected أحمر
const statusBadgeClass: Record<CandidateStatus, string> = {
  [CandidateStatus.None]: "",
  [CandidateStatus.Shortlisted]: "bg-green-500/15 text-green-400",
  [CandidateStatus.OnTrial]: "bg-green-500/15 text-green-400",
  [CandidateStatus.Watched]: "bg-yellow-500/15 text-yellow-400",
  [CandidateStatus.Rejected]: "bg-red-500/15 text-red-400",
  [CandidateStatus.Signed]: "bg-blue-500/15 text-blue-400",
};

const positionBadgeClass = (position: Candidate["position"]) => {
  const label = PositionLabels[position];
  if (label === "GK") return "bg-orange-500/15 text-orange-400";
  if (["CB", "RB", "LB"].includes(label)) return "bg-blue-500/15 text-blue-400";
  if (["CDM", "CM", "CAM"].includes(label)) return "bg-green-500/15 text-green-400";
  if (["RW", "LW", "ST"].includes(label)) return "bg-red-500/15 text-red-400";
  return "bg-slate-700 text-slate-400";
};

interface Props {
  filtered: Candidate[];
  selectedId: string;
  onSelect: (id: string) => void;
  search: string;
  onSearchChange: (v: string) => void;
  statusFilter: CandidateStatus | "All";
  onStatusChange: (v: CandidateStatus | "All") => void;
}

export default function CandidateListPanel({
  filtered,
  selectedId,
  onSelect,
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: Props) {
  // الليستة الكاملة من الـ store (مش الـ filtered) عشان نحسب عليها أرقام الفلاتر
  const candidates = useAppSelector((state) => state.candidates.list);

  const [isAddOpen, setIsAddOpen] = useState(false);

  const getCount = (status: CandidateStatus | "All") =>
    status === "All"
      ? candidates.length
      : candidates.filter((c) => hasStatus(c.status, status)).length;

  return (
    <div className="flex w-[320px] shrink-0 flex-col border-r border-slate-800 bg-slate-950">
      {/* HEADER */}
      <div className="border-b border-slate-800 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[15px] font-bold text-white">Candidates</span>
          <button
            onClick={() => setIsAddOpen(true)}
            className="rounded-lg bg-green-500 px-3 py-1.5 text-[11px] font-semibold text-black transition-colors hover:bg-green-400"
          >
            + Add
          </button>
        </div>

        <div className="relative mb-3">
          <Search
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search candidates..."
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-green-500"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => onStatusChange(f.status)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                statusFilter === f.status
                  ? "border-green-500 bg-green-500/10 text-green-400"
                  : "border-slate-700 text-slate-400 hover:bg-slate-800"
              }`}
            >
              {f.label} ({getCount(f.status)})
            </button>
          ))}
        </div>
      </div>

      {/* LIST */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-slate-400">
            No candidates match.
          </div>
        ) : (
          groups.map((g) => {
            const list = filtered
              .filter((c) => hasStatus(c.status, g.status))
              .sort((a, b) => b.scoutRating - a.scoutRating);
            if (list.length === 0) return null;
            return (
              <div key={g.status}>
                <div
                  className={`px-4 pb-1.5 pt-3 text-[10px] font-bold uppercase tracking-wide ${g.color}`}
                >
                  {g.icon} {g.label}
                </div>
                {list.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onSelect(c.id)}
                    className={`block w-full border-b border-slate-800/60 px-4 py-3 text-left transition-colors ${
                      selectedId === c.id ? "bg-slate-800" : "hover:bg-slate-800/60"
                    } ${hasStatus(c.status, CandidateStatus.Rejected) ? "opacity-70" : ""}`}
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <div className="flex-1">
                        <div className="text-[13px] font-semibold text-white">
                          {c.fullName}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {PositionLabels[c.position]} · {c.currentTeamName} · Age{" "}
                          {c.age} · {c.nationality}
                        </div>
                      </div>
                      <div className="text-sm font-bold text-green-400">
                        {c.scoutRating}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {getActiveStatuses(c.status)
                        .filter((flag) => flag !== CandidateStatus.None)
                        .map((flag) => (
                          <span
                            key={flag}
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClass[flag]}`}
                          >
                            {StatusLabels[flag]}
                          </span>
                        ))}
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${positionBadgeClass(c.position)}`}
                      >
                        {PositionLabels[c.position]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            );
          })
        )}
      </div>

      <AddCandidateModal open={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </div>
  );
}