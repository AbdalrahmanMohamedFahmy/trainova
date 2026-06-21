import { useAppSelector } from "@/hooks/redux";
import type { Candidate } from "@/features/candidate/candidates/candidates.types";

interface Props {
  candidateId: string;
}

// بيحدد لون البار حسب القيمة بما إن الداتا الحقيقية مفيهاش colorClass جاهز لكل سمة
function getSkillColor(value: number): "blue" | "yellow" | "red" | "green" {
  if (value >= 80) return "green";
  if (value >= 60) return "blue";
  if (value >= 40) return "yellow";
  return "red";
}

function buildSkills(c: Candidate) {
  return [
    { label: "Pace", value: c.pace },
    { label: "Shooting", value: c.shooting },
    { label: "Dribbling", value: c.dribbling },
    { label: "Passing", value: c.passing },
    { label: "Physicality", value: c.physicality },
    { label: "Positioning", value: c.positioning },
    { label: "Defending", value: c.defending },
    { label: "Vision", value: c.vision },
  ].map((s) => ({ ...s, colorClass: getSkillColor(s.value) }));
}

function useCandidate(candidateId: string) {
  return useAppSelector((state) => ({
    candidate: state.candidates.list.find((c) => c.id === candidateId),
    isLoading: state.candidates.isLoading,
    error: state.candidates.error,
  }));
}

function CardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-3 text-sm font-semibold text-white">{title}</div>
      {children}
    </div>
  );
}

function CardState({
  isLoading,
  error,
  candidate,
}: {
  isLoading: boolean;
  error: string | null;
  candidate: Candidate | undefined;
}) {
  if (isLoading) {
    return (
      <div className="py-4 text-center text-[13px] text-slate-400">
        Loading...
      </div>
    );
  }
  if (error) {
    return <div className="py-4 text-center text-[13px] text-red-400">{error}</div>;
  }
  if (!candidate) {
    return (
      <div className="py-4 text-center text-[13px] text-slate-400">
        No data.
      </div>
    );
  }
  return null;
}

export function CandidateSkills({ candidateId }: Props) {
  const { candidate, isLoading, error } = useCandidate(candidateId);
  const state = CardState({ isLoading, error, candidate });

  return (
    <CardShell title="Skill Assessment">
      {state ?? (
        <div className="space-y-3">
          {buildSkills(candidate!).map((s) => (
            <div key={s.label}>
              <div className="mb-1 flex justify-between text-xs text-slate-400">
                <span>{s.label}</span>
                <span className="font-semibold text-white">{s.value}</span>
              </div>

              <div className="h-[5px] overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full ${
                    s.colorClass === "blue"
                      ? "bg-blue-400"
                      : s.colorClass === "yellow"
                        ? "bg-yellow-400"
                        : s.colorClass === "red"
                          ? "bg-red-400"
                          : "bg-green-400"
                  }`}
                  style={{ width: `${s.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </CardShell>
  );
}

export function CandidatePersonalDetails({ candidateId }: Props) {
  const { candidate: c, isLoading, error } = useCandidate(candidateId);
  const state = CardState({ isLoading, error, candidate: c });

  const details = c
    ? [
        { label: "Date of Birth", value: c.dateOfBirth },
        { label: "Nationality", value: c.nationality },
        {
          label: "Market Value",
          value: c.marketValue ? `$${c.marketValue.toLocaleString()}` : undefined,
          accent: true,
        },
        { label: "Contract Until", value: c.contractEnd },
       { label: "Agent", value: c.agent, fullWidth: true },
      ]
    : [];

  return (
    <CardShell title="Personal Details">
      {state ?? (
        <div className="grid grid-cols-2 gap-2.5">
          {details.map((d) => (
            <div
              key={d.label}
             className={`rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 ${
                d.fullWidth ? "col-span-2" : ""
              }`}
            >
              <div className="text-[9px] uppercase tracking-wide text-slate-500">
                {d.label}
              </div>
              <div
                className={`mt-0.5 text-[13px] font-medium ${
                  d.accent ? "text-green-400" : "text-slate-200"
                }`}
              >
                {d.value ?? "—"}
              </div>
            </div>
          ))}
        </div>
      )}
    </CardShell>
  );
}

export function CandidateScoutInfo({ candidateId }: Props) {
  const { candidate: c, isLoading, error } = useCandidate(candidateId);
  const state = CardState({ isLoading, error, candidate: c });

  const info = c
    ? [
        { label: "Matches Watched", value: c.matchesWatchedCount, accent: true },
        { label: "Shortlist Rank", value: c.shortlistRank },
        { label: "On Trial", value: c.isOnTrial ? "Yes" : "No" },
       { label: "Notes", value: c.notesSnippet, fullWidth: true },
      ]
    : [];

  return (
    <CardShell title="Scout Information">
      {state ?? (
        <div className="grid grid-cols-3 gap-2.5">
          {info.map((d) => (
            <div
              key={d.label}
             className={`rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 ${
                d.fullWidth ? "col-span-3" : ""
              }`}
            >
              <div className="text-[9px] uppercase tracking-wide text-slate-500">
                {d.label}
              </div>
              <div
                className={`mt-0.5 text-[13px] font-medium ${
                  d.accent ? "text-green-400" : "text-slate-200"
                }`}
              >
                {d.value ?? "—"}
              </div>
            </div>
          ))}
        </div>
      )}
    </CardShell>
  );
}