"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import useGetPlayerMedical from "@/app/utils/hooks/playerhooks/useGetPlayerMedical";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  Calendar,
  ClipboardList,
  Download,
  Heart,
  type LucideIcon,
  MapPin,
  Thermometer,
} from "lucide-react";

type ApiEnvelope<T> = {
  data?: T;
  message?: string;
  statusCode?: number;
};

type TrainingSession = {
  trainingSessionName?: string | null;
  sessionType?: string | null;
  sessionState?: string | null;
  place?: string | null;
  happenedAt?: string | null;
  id?: string | null;
};

type Injury = {
  injuryId?: string | null;
  playerId?: string | null;
  status?: string | null;
  cause?: string | null;
  severtiyGrade?: string | null;
  severityGrade?: string | null;
  bodyPart?: string | null;
  notes?: string | null;
  isNew?: boolean | null;
  happendAt?: string | null;
  happenedAt?: string | null;
  returnedAt?: string | null;
  expectedReturnDate?: string | null;
  lastUpdate?: string | null;
  id?: string | null;
  createdAt?: string | null;
};

type InjuryGroup = {
  bodyPart?: string | null;
  bartInjuries?: Injury[];
};

type PlayerMedicalDetails = {
  injuries?: InjuryGroup[];
  pastInjuries?: Injury[] | InjuryGroup[];
  nextCheckup?: TrainingSession[];
  trainingSessions?: TrainingSession[];
  pastInjuriesCount?: number;
  trainigSessionsCount?: number;
  trainingSessionsCount?: number;
  daysMissed?: number;
  anyActive?: boolean;
  lastCheckup?: string | null;
};

type Tone = "emerald" | "blue" | "yellow" | "red" | "purple";

const toneClasses: Record<Tone, { icon: string; value: string; bg: string; border: string; chip: string }> = {
  emerald: {
    icon: "text-emerald-400",
    value: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    chip: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  blue: {
    icon: "text-blue-400",
    value: "text-blue-400",
    bg: "bg-blue-500/15",
    border: "border-blue-500/30",
    chip: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
  yellow: {
    icon: "text-yellow-400",
    value: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/30",
    chip: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  },
  red: {
    icon: "text-red-400",
    value: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/30",
    chip: "bg-red-500/15 text-red-400 border-red-500/30",
  },
  purple: {
    icon: "text-purple-400",
    value: "text-purple-400",
    bg: "bg-purple-500/15",
    border: "border-purple-500/30",
    chip: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  },
};

const bodyAreas = [
  "HeadAndNeck",
  "ChestAndTorso",
  "LeftArm",
  "RightArm",
  "LeftLeg",
  "RightLeg",
];

function unwrapMedicalResponse(response: ApiEnvelope<PlayerMedicalDetails> | PlayerMedicalDetails | undefined) {
  if (!response) return undefined;
  if ("data" in response && response.data) return response.data;
  return response as PlayerMedicalDetails;
}

function normalizeInjuries(items?: Injury[] | InjuryGroup[]) {
  if (!items?.length) return [];
  return items.flatMap((item) => {
    if ("bartInjuries" in item) return item.bartInjuries ?? [];
    return item as Injury;
  });
}

function formatDate(value?: string | null, fallback = "Not scheduled") {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatDateTime(value?: string | null, fallback = "Not scheduled") {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function toLabel(value?: string | null, fallback = "Unknown") {
  if (!value) return fallback;
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/And/g, "&")
    .trim();
}

function plural(count: number, one: string, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}

function daysBetween(start?: string | null, end?: string | null) {
  if (!start || !end) return "-";
  const startDate = new Date(start);
  const endDate = new Date(end);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return "-";
  return String(Math.max(0, Math.ceil((endDate.getTime() - startDate.getTime()) / 86400000)));
}

function severityTone(severity?: string | null): Tone {
  const normalized = severity?.toLowerCase() ?? "";
  if (normalized.includes("severe")) return "red";
  if (normalized.includes("moderate")) return "yellow";
  if (normalized.includes("mild") || normalized.includes("minor")) return "blue";
  return "purple";
}

function statusTone(status?: string | null): Tone {
  const normalized = status?.toLowerCase() ?? "";
  if (normalized.includes("heal") || normalized.includes("active")) return "yellow";
  if (normalized.includes("return") || normalized.includes("recover")) return "emerald";
  return "blue";
}

function getInjuryDate(injury: Injury) {
  return injury.happendAt ?? injury.happenedAt ?? injury.createdAt;
}

function StatCard({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  tone: Tone;
  icon: LucideIcon;
}) {
  const classes = toneClasses[tone];

  return (
    <Card className="bg-cardbg border-borderc">
      <CardContent className="p-4">
        <div className={`w-8 h-8 rounded-lg ${classes.bg} flex items-center justify-center mb-2.5`}>
          <Icon className={`h-4 w-4 ${classes.icon}`} />
        </div>
        <div className={`text-[22px] font-extrabold leading-none ${classes.value}`}>{value}</div>
        <div className="text-[11px] text-mutedtx mt-1">{label}</div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-borderc bg-secondarybg p-4 text-sm text-mutedtx">
      {children}
    </div>
  );
}

export default function PlayerMedical() {
  const { user } = useAuth();
  const { data, isLoading } = useGetPlayerMedical();
  const medical = unwrapMedicalResponse(data);

  const name = user?.showName ?? "Player";
  const activeInjuries = normalizeInjuries(medical?.injuries);
  const pastInjuries = normalizeInjuries(medical?.pastInjuries);
  const allInjuries = [...activeInjuries, ...pastInjuries];
  const nextCheckup = medical?.nextCheckup?.[0];
  const sessions = medical?.trainingSessions ?? [];

  const activeCount = activeInjuries.length;
  const hasActive = medical?.anyActive ?? activeCount > 0;
  const pastCount = medical?.pastInjuriesCount ?? pastInjuries.length;
  const sessionsCount = medical?.trainigSessionsCount ?? medical?.trainingSessionsCount ?? sessions.length;
  const activeBodyParts = new Set(activeInjuries.map((injury) => injury.bodyPart).filter(Boolean));
  const heroTone: Tone = hasActive ? "yellow" : "emerald";
  const heroClasses = toneClasses[heroTone];
  const primaryActive = activeInjuries[0];

  const stats = [
    { label: "Active Injuries", value: activeCount, tone: hasActive ? "yellow" : "emerald", icon: Activity },
    { label: "Past Injuries", value: pastCount, tone: "blue", icon: Calendar },
    { label: "Days Missed", value: medical?.daysMissed ?? 0, tone: "purple", icon: Thermometer },
    { label: "Last Checkup", value: formatDate(medical?.lastCheckup, "-"), tone: "emerald", icon: ClipboardList },
  ] as const;

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-start justify-between gap-4 mb-1">
        <div>
          <h1 className="text-2xl font-bold text-primarytx">Medical</h1>
          <p className="text-sm text-mutedtx mt-1">Your health status, injury history, and recovery plans</p>
        </div>
        <button className="text-xs font-medium py-2 px-4 rounded-lg border border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx transition-colors flex items-center gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Download Report
        </button>
      </div>

      <div className={`border rounded-xl p-6 flex items-center gap-6 ${heroClasses.bg} ${heroClasses.border}`}>
        <div className={`w-16 h-16 rounded-xl ${heroClasses.bg} border-2 ${heroClasses.border} flex items-center justify-center shrink-0`}>
          <Heart className={`h-7 w-7 ${heroClasses.icon}`} />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-primarytx">
            {name} - {hasActive ? "In Recovery" : "Fully Fit"}
          </h2>
          <p className="text-sm text-mutedtx mt-1">
            {isLoading
              ? "Loading latest medical details..."
              : hasActive
                ? `${plural(activeCount, "active injury", "active injuries")}. Latest affected area: ${toLabel(primaryActive?.bodyPart)}.`
                : `No active injuries. Last medical examination: ${formatDate(medical?.lastCheckup, "No checkup recorded")}.`}
          </p>
          <p className={`text-xs ${heroClasses.value} mt-1`}>
            {hasActive
              ? `Expected return: ${formatDate(primaryActive?.expectedReturnDate, "not set")}`
              : "Cleared for full training and match selection"}
          </p>
        </div>
        <div className={`px-5 py-2 rounded-lg border text-sm font-bold ${heroClasses.chip}`}>
          {hasActive ? "ACTIVE" : "FIT"}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-[18px]">
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Body Status Map</CardTitle>
            <span className="text-[11px] text-mutedtx">{plural(activeCount, "active area")}</span>
          </CardHeader>
          <CardContent className="p-[18px] flex flex-col sm:flex-row gap-5">
            <div className="shrink-0">
              <svg viewBox="0 0 160 320" width="160" aria-label="Body status map">
                <circle
                  cx="80"
                  cy="35"
                  r="28"
                  fill={activeBodyParts.has("HeadAndNeck") ? "rgba(245,158,11,.18)" : "rgba(0,208,132,.12)"}
                  stroke={activeBodyParts.has("HeadAndNeck") ? "#f59e0b" : "#00D084"}
                  strokeWidth="1.5"
                />
                <rect
                  x="50"
                  y="65"
                  width="60"
                  height="80"
                  rx="8"
                  fill={activeBodyParts.has("ChestAndTorso") ? "rgba(245,158,11,.18)" : "rgba(0,208,132,.1)"}
                  stroke={activeBodyParts.has("ChestAndTorso") ? "#f59e0b" : "#00D084"}
                  strokeWidth="1"
                />
                <rect x="22" y="68" width="26" height="65" rx="10" fill="rgba(0,208,132,.1)" stroke="#00D084" strokeWidth="1" />
                <rect x="112" y="68" width="26" height="65" rx="10" fill="rgba(0,208,132,.1)" stroke="#00D084" strokeWidth="1" />
                <rect x="48" y="148" width="28" height="90" rx="10" fill="rgba(0,208,132,.1)" stroke="#00D084" strokeWidth="1" />
                <rect x="84" y="148" width="28" height="90" rx="10" fill="rgba(0,208,132,.1)" stroke="#00D084" strokeWidth="1" />
                <text x="80" y="100" fontSize="9" fill={activeBodyParts.has("ChestAndTorso") ? "#f59e0b" : "#00D084"} textAnchor="middle" fontWeight="700">
                  CHEST
                </text>
                <text x="80" y="115" fontSize="8" fill="#8B949E" textAnchor="middle">
                  {activeBodyParts.has("ChestAndTorso") ? "In healing" : "Clear"}
                </text>
                <text x="80" y="185" fontSize="8" fill="#8B949E" textAnchor="middle">
                  Legs clear
                </text>
                <text x="80" y="36" fontSize="8" fill="#8B949E" textAnchor="middle">
                  {activeBodyParts.has("HeadAndNeck") ? "Healing" : "Head clear"}
                </text>
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-primarytx mb-3">Body Area Status</div>
              <div className="space-y-2">
                {bodyAreas.map((area) => {
                  const active = activeBodyParts.has(area);
                  return (
                    <div
                      key={area}
                      className={`flex justify-between items-center p-2 rounded-lg bg-secondarybg border ${active ? "border-yellow-500/25" : "border-emerald-500/15"}`}
                    >
                      <span className="text-sm text-primarytx">{toLabel(area)}</span>
                      <span className={`text-xs font-bold ${active ? "text-yellow-400" : "text-emerald-400"}`}>
                        {active ? "In healing" : "Clear"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3.5">
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Training Sessions</CardTitle>
              <span className="text-[11px] text-mutedtx">{sessionsCount} recorded</span>
            </CardHeader>
            <CardContent className="p-[18px] space-y-2.5">
              {sessions.slice(0, 3).map((session) => (
                <div key={session.id ?? session.happenedAt} className="p-3 rounded-lg bg-secondarybg border border-borderc/50">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-primarytx">{session.trainingSessionName || "Training session"}</div>
                      <div className="text-[11px] text-mutedtx mt-0.5">{formatDateTime(session.happenedAt)}</div>
                    </div>
                    <span className="text-[10px] font-bold text-blue-400">{session.sessionState || "Session"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-mutedtx mt-2">
                    <MapPin className="h-3 w-3" />
                    {session.place || "No place added"}
                  </div>
                </div>
              ))}
              {!sessions.length && <EmptyState>No training sessions recorded yet.</EmptyState>}
            </CardContent>
          </Card>

          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Next Checkup</CardTitle>
            </CardHeader>
            <CardContent className="p-[18px]">
              {nextCheckup ? (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondarybg border border-blue-500/20">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/15 flex items-center justify-center shrink-0">
                    <Calendar className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-primarytx">{nextCheckup.trainingSessionName || "Medical checkup"}</div>
                    <div className="text-xs text-mutedtx mt-0.5">{formatDateTime(nextCheckup.happenedAt)}</div>
                    <div className="text-[11px] text-blue-400 mt-1">{nextCheckup.place || "Location not set"}</div>
                  </div>
                </div>
              ) : (
                <EmptyState>No upcoming checkup scheduled.</EmptyState>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="bg-cardbg border-borderc">
        <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
          <CardTitle className="text-sm font-semibold text-primarytx">Injury History</CardTitle>
          <span className="text-xs text-mutedtx">{plural(allInjuries.length, "injury", "injuries")} recorded</span>
        </CardHeader>
        {allInjuries.length ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] text-mutedtx font-semibold uppercase tracking-wide">
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Date</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Cause</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Body Part</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Severity</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Days Out</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Expected Return</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Notes</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Status</th>
                </tr>
              </thead>
              <tbody>
                {allInjuries.map((injury) => {
                  const severity = injury.severtiyGrade ?? injury.severityGrade;
                  const severityClasses = toneClasses[severityTone(severity)];
                  const statusClasses = toneClasses[statusTone(injury.status)];
                  return (
                    <tr key={injury.id ?? injury.injuryId ?? getInjuryDate(injury)} className="hover:bg-secondarybg transition-colors">
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{formatDate(getInjuryDate(injury), "-")}</td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{toLabel(injury.cause)}</td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{toLabel(injury.bodyPart)}</td>
                      <td className={`py-3 px-3 text-sm border-b border-borderc/50 font-bold ${severityClasses.value}`}>{severity || "-"}</td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">
                        {daysBetween(getInjuryDate(injury), injury.returnedAt ?? injury.expectedReturnDate)}
                      </td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{formatDate(injury.expectedReturnDate, "-")}</td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{injury.notes || "-"}</td>
                      <td className="py-3 px-3 border-b border-borderc/50">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusClasses.chip}`}>
                          {toLabel(injury.status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <CardContent className="p-[18px]">
            <EmptyState>No injury history recorded.</EmptyState>
          </CardContent>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Recent Medical Activity</CardTitle>
            <span className="text-xs text-mutedtx">{formatDate(medical?.lastCheckup, "No last checkup")}</span>
          </CardHeader>
          <div className="px-[18px]">
            {sessions.slice(0, 5).map((session) => (
              <div key={session.id ?? session.happenedAt} className="flex items-center gap-3 py-3 border-b border-borderc/50 last:border-b-0">
                <div className="w-9 h-9 rounded-lg bg-blue-500/15 flex items-center justify-center shrink-0">
                  <ClipboardList className="h-4 w-4 text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-primarytx">{session.trainingSessionName || "Training session"}</div>
                  <div className="text-[11px] text-mutedtx mt-0.5">
                    {formatDateTime(session.happenedAt)} - {session.place || "No place added"}
                  </div>
                </div>
                <div className="text-xs font-bold text-emerald-400">{session.sessionType || "Other"}</div>
              </div>
            ))}
            {!sessions.length && (
              <div className="py-3">
                <EmptyState>No recent activity recorded.</EmptyState>
              </div>
            )}
          </div>
        </Card>

        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-3 border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Medical Notes</CardTitle>
          </CardHeader>
          <CardContent className="p-[18px] pt-2.5 space-y-3">
            {allInjuries
              .filter((injury) => injury.notes)
              .map((injury) => {
                const border = statusTone(injury.status) === "yellow" ? "border-yellow-400" : "border-emerald-400";
                return (
                  <div key={`note-${injury.id ?? injury.injuryId}`} className={`p-3.5 rounded-lg bg-secondarybg border-l-[3px] ${border}`}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-bold text-emerald-400">{toLabel(injury.bodyPart)}</span>
                      <span className="text-[11px] text-mutedtx">{formatDate(getInjuryDate(injury), "-")}</span>
                    </div>
                    <p className="text-sm text-primarytx leading-relaxed">{injury.notes}</p>
                  </div>
                );
              })}
            {!allInjuries.some((injury) => injury.notes) && <EmptyState>No medical notes recorded.</EmptyState>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
