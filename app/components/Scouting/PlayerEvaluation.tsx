"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/redux"; // ظبط الباث
import { fetchCandidateNotes } from "../../../features/candidate/candidateNotes/candidateNotes.thunks"; // ظبط الباث
import {
  Candidate,
  PositionLabels,
  StatusLabels,
  getActiveStatuses,
} from "../../../features/candidate/candidates/candidates.types"; // ظبط الباث

interface Props {
  player: Candidate;
}

// ============================================================
// HELPERS
// ============================================================

function getSkillColor(value: number): "green" | "yellow" | "red" {
  if (value >= 80) return "green";
  if (value >= 60) return "yellow";
  return "red";
}

const statusColorMap: Record<string, string> = {
  Signed: "bg-green-500/15 text-green-400",
  Shortlisted: "bg-green-500/15 text-green-400",
  OnTrial: "bg-yellow-500/15 text-yellow-400",
  Watched: "bg-blue-500/15 text-blue-400",
  Rejected: "bg-red-500/15 text-red-400",
};

export default function PlayerEvaluation({ player }: Props) {
  const dispatch = useAppDispatch();
  const { list: notes } = useAppSelector((state) => state.candidateNotes);

  useEffect(() => {
    dispatch(fetchCandidateNotes({ candidateId: player.id }));
  }, [dispatch, player.id]);

  const highPotential = player.scoutRating >= 85;

  const skills = [
    { label: "Pace", value: player.pace },
    { label: "Shooting", value: player.shooting },
    { label: "Dribbling", value: player.dribbling },
    { label: "Passing", value: player.passing },
    { label: "Physicality", value: player.physicality },
    { label: "Positioning", value: player.positioning },
    { label: "Defending", value: player.defending },
    { label: "Vision", value: player.vision },
  ].map((s) => ({ ...s, colorClass: getSkillColor(s.value) }));

  const activeStatuses = getActiveStatuses(player.status);

  // أحدث note (على فرض إن أول عنصر هو الأحدث)
  const latestNote = notes[0]?.text ?? "لا توجد ملاحظات بعد";

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      {/* HEADER */}
      <div className="mb-4 flex items-center gap-3">
        <div>
          <div className="text-[15px] font-bold text-white">{player.fullName}</div>
          <div className="text-xs text-gray-400">
            {PositionLabels[player.position]} • {player.currentTeamName} • Age{" "}
            {player.age} • {player.nationality}
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {activeStatuses.map((status) => (
              <span
                key={status}
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  statusColorMap[StatusLabels[status]] ??
                  "bg-gray-500/15 text-gray-300"
                }`}
              >
                {StatusLabels[status]}
              </span>
            ))}

            {highPotential && (
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] font-semibold text-blue-400">
                High Potential
              </span>
            )}
          </div>
        </div>
        <div className="ml-auto text-center">
          <div className="text-[28px] font-extrabold leading-none text-green-400">
            {player.scoutRating}
          </div>
          <div className="text-[10px] text-gray-400">Scout Rating</div>
        </div>
      </div>

      {/* SKILLS */}
      <div className="grid grid-cols-2 gap-3">
        {skills.map((s) => (
          <div key={s.label}>
            <div className="mb-1 flex justify-between text-xs text-gray-400">
              <span>{s.label}</span>
              <span className="font-semibold text-white">{s.value}</span>
            </div>

            <div className="h-[5px] overflow-hidden rounded-full bg-gray-700">
              <div
                className={`h-full rounded-full ${
                  s.colorClass === "green"
                    ? "bg-green-400"
                    : s.colorClass === "yellow"
                    ? "bg-yellow-400"
                    : "bg-red-400"
                }`}
                style={{ width: `${s.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* NOTES */}
      <div className="mt-4 border-t border-gray-800 pt-4">
        <div className="mb-2 text-xs text-gray-400">Scout Notes</div>
        <div className="rounded-lg bg-gray-800 p-3 text-[13px] leading-relaxed text-gray-300">
          {latestNote}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="mt-3.5 flex gap-2.5">
        <button className="flex flex-1 justify-center gap-1.5 rounded-lg bg-green-500 px-4 py-2 text-[13px] font-medium text-black transition-colors hover:bg-green-400">
          Recommend for Trial
        </button>

        <button className="flex items-center gap-1.5 rounded-lg border border-gray-700 px-4 py-2 text-[13px] font-medium text-gray-300 transition-colors hover:bg-gray-800 hover:text-white">
          Edit Report
        </button>
      </div>
    </div>
  );
}