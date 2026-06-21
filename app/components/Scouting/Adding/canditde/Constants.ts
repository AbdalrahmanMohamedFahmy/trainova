import { Position, CandidateStatus, type CreateCandidatePayload } from "@/features/candidate/candidates/candidates.types";

export const EMPTY_FORM: CreateCandidatePayload = {
  fullName: "",
  age: 0,
  currentTeamName: "",
  injuryRisk: 0,
  performanceLevel: 0,
  scoutRating: 5,
  dateOfBirth: "",
  height: 0,
  weight: 0,
  preferredFoot: "Right",
  nationality: "",
  contractEnd: "",
  marketValue: 0,
  agent: "",
  pace: 0,
  shooting: 0,
  dribbling: 0,
  passing: 0,
  physicality: 0,
  positioning: 0,
  defending: 0,
  vision: 0,
  shortlistRank: 0,
  matchesWatchedCount: 0,
  position: Position.ST,
};

export const TECHNICAL_STATS: [keyof CreateCandidatePayload, string][] = [
  ["pace", "Pace"],
  ["shooting", "Shooting"],
  ["dribbling", "Dribbling"],
  ["passing", "Passing"],
  ["physicality", "Physicality"],
  ["positioning", "Positioning"],
  ["defending", "Defending"],
  ["vision", "Vision"],
];

export const STATUS_OPTIONS = [
  { flag: CandidateStatus.Shortlisted, label: "Shortlisted", color: "border-blue-500/50 text-blue-400 bg-blue-500/10" },
  { flag: CandidateStatus.OnTrial, label: "On Trial", color: "border-amber-500/50 text-amber-400 bg-amber-500/10" },
  { flag: CandidateStatus.Watched, label: "Watched", color: "border-purple-500/50 text-purple-400 bg-purple-500/10" },
  { flag: CandidateStatus.Rejected, label: "Rejected", color: "border-red-500/50 text-red-400 bg-red-500/10" },
  { flag: CandidateStatus.Signed, label: "Signed", color: "border-green-500/50 text-green-400 bg-green-500/10" },
] as const;