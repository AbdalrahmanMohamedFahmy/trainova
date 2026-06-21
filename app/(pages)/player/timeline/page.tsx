"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Circle, Square, Star, Plus, Search } from "lucide-react";

interface TimelineItem {
  date: string;
  time: string;
  type: "match" | "training" | "medical" | "award" | "fitness" | "message";
  title: string;
  meta: string;
  detail: string;
  rating?: string;
  ratingColor?: string;
}

interface MonthGroup {
  label: string;
  items: TimelineItem[];
}

const timelineData: MonthGroup[] = [
  {
    label: "February 2026",
    items: [
      { date: "Feb 8", time: "14:30", type: "match", title: "FC Barcelona vs Real Madrid — Won 3–1", meta: "La Liga · Matchday 24 · Camp Nou · Home", detail: "2 Goals · 1 Assist · 94% pass accuracy · 11.2 km · Player of the Match", rating: "9.1" },
      { date: "Feb 7", time: "10:00", type: "award", title: "Player of the Month — January 2026", meta: "Club Award · Announced by coaching staff", detail: "Recognized for 4 goals and 3 assists across 5 matches in January." },
      { date: "Feb 6", time: "14:00", type: "training", title: "Strength & Conditioning Session", meta: "Gym · Coach Lopez · 90 min · Attended", detail: "High intensity weights. Quadriceps and hamstring focus. Load index: 7.2/10." },
      { date: "Feb 5", time: "10:00", type: "medical", title: "Routine Full Body Assessment", meta: "Dr. Thompson · Medical Center · 45 min", detail: "All vitals normal. Fully cleared for training and match selection. No restrictions." },
      { date: "Feb 1", time: "20:00", type: "match", title: "FC Barcelona vs Atletico Madrid — Won 2–0", meta: "La Liga · Matchday 23 · Camp Nou · Home", detail: "1 Goal · 0 Assists · 88% pass accuracy · 10.8 km", rating: "8.8" },
    ],
  },
  {
    label: "January 2026",
    items: [
      { date: "Jan 28", time: "10:00", type: "medical", title: "Physiotherapy Session — Ankle Follow-up", meta: "Dr. Williams · Physio Room · 30 min", detail: "Final session for ankle sprain recovery. Ankle fully healed. No more restrictions on running drills." },
      { date: "Jan 25", time: "16:00", type: "training", title: "Video Analysis Session", meta: "Media Room · Analyst · 60 min · Attended", detail: "Reviewed 3 set-piece sequences and opponent press triggers. Tactical notes shared with coaching staff." },
      { date: "Jan 18", time: "20:00", type: "match", title: "FC Barcelona vs Sevilla FC — Won 4–2", meta: "La Liga · Matchday 22 · Camp Nou · Home", detail: "2 Goals · 2 Assists · 91% pass accuracy · 11.6 km · Best match rating this season", rating: "9.4", ratingColor: "text-blue-400" },
      { date: "Jan 15", time: "09:00", type: "medical", title: "Blood Work Panel", meta: "Lab · Results received Jan 16", detail: "All levels within normal range. Slight iron deficiency noted. Supplement prescribed by nutritionist." },
      { date: "Jan 11", time: "20:00", type: "match", title: "Real Sociedad vs FC Barcelona — Lost 1–0", meta: "La Liga · Matchday 21 · Reale Arena · Away", detail: "0 Goals · 0 Assists · 76% pass accuracy · 10.1 km · Difficult away fixture", rating: "7.5", ratingColor: "text-yellow-400" },
      { date: "Jan 3", time: "08:00", type: "fitness", title: "Muscle Fatigue Recovery — Quadriceps", meta: "4 days rest · Dec 30 – Jan 3", detail: "Minor fatigue, managed with rest and massage. No matches missed. Returned to full training Jan 4." },
    ],
  },
  {
    label: "December 2025",
    items: [
      { date: "Dec 20", time: "18:00", type: "match", title: "FC Barcelona vs Villarreal — Won 3–0", meta: "La Liga · Matchday 17 · Camp Nou · Home", detail: "1 Goal · 2 Assists · 89% pass accuracy · 10.5 km", rating: "8.9" },
      { date: "Dec 12", time: "10:00", type: "award", title: "Assist of the Month — November 2025", meta: "Club Award", detail: "Recognized for through ball assist leading to the winning goal vs Atletico Madrid." },
    ],
  },
];

const typeStyles: Record<string, { dot: string; badge: string }> = {
  match: { dot: "bg-blue-500/15 border-blue-500 text-blue-400", badge: "bg-blue-500/15 text-blue-400" },
  training: { dot: "bg-emerald-500/15 border-emerald-500 text-emerald-400", badge: "bg-emerald-500/15 text-emerald-400" },
  medical: { dot: "bg-red-500/15 border-red-500 text-red-400", badge: "bg-red-500/15 text-red-400" },
  award: { dot: "bg-yellow-500/15 border-yellow-500 text-yellow-400", badge: "bg-yellow-500/15 text-yellow-400" },
  fitness: { dot: "bg-purple-500/15 border-purple-500 text-purple-400", badge: "bg-purple-500/15 text-purple-400" },
  message: { dot: "bg-gray-500/25 border-mutedtx text-mutedtx", badge: "bg-gray-500/15 text-mutedtx" },
};

function TimelineTypeIcon({ type }: { type: string }) {
  switch (type) {
    case "match": return <Circle className="h-3 w-3" />;
    case "training": return <Square className="h-3 w-3" />;
    case "medical": return <Plus className="h-3 w-3" />;
    case "award": return <Star className="h-3 w-3" />;
    case "fitness": return <span className="text-[10px] font-bold">⚡</span>;
    default: return <Circle className="h-3 w-3" />;
  }
}

export default function PlayerTimeline() {
  const { user } = useAuth();
  const name = user?.showName ?? "Player";

  return (
    <div className="p-8 space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h1 className="text-2xl font-bold text-primarytx">My Timeline</h1>
          <p className="text-sm text-mutedtx mt-1">Complete history of your activities, matches, and milestones</p>
        </div>
        <button className="text-xs font-medium py-2 px-4 rounded-lg border border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx transition-colors flex items-center gap-1.5">
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export PDF
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-5 gap-3.5">
        {[
          { label: "Matches Played", value: "28", color: "blue" },
          { label: "Training Sessions", value: "54", color: "emerald" },
          { label: "Medical Events", value: "6", color: "red" },
          { label: "Awards & Milestones", value: "4", color: "yellow" },
          { label: "Total Activities", value: "92", color: "purple" },
        ].map((stat) => (
          <Card key={stat.label} className="bg-cardbg border-borderc">
            <CardContent className="p-3.5 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg bg-${stat.color}-500/15 flex items-center justify-center shrink-0`}>
                <Circle className={`h-3.5 w-3.5 text-${stat.color}-400`} />
              </div>
              <div>
                <div className="text-xl font-extrabold text-primarytx">{stat.value}</div>
                <div className="text-[11px] text-mutedtx">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap items-center">
        {[
          { label: "All", active: true, cls: "" },
          { label: "Matches", active: false, cls: "fp-match" },
          { label: "Training", active: false, cls: "fp-train" },
          { label: "Medical", active: false, cls: "fp-medical" },
          { label: "Awards", active: false, cls: "fp-award" },
          { label: "Fitness", active: false, cls: "fp-fitness" },
        ].map((filter) => (
          <button
            key={filter.label}
            className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors font-medium ${
              filter.active
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-400"
                : "border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx"
            }`}
          >
            {filter.label}
          </button>
        ))}
        <div className="relative flex-1 max-w-[260px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-mutedtx" />
          <input
            type="text"
            placeholder="Search timeline..."
            className="w-full bg-cardbg border border-borderc rounded-lg py-1.5 pl-8 pr-3 text-xs text-primarytx outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* Timeline + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-7 items-start">

        {/* Main Feed */}
        <div className="space-y-8">
          {timelineData.map((group) => (
            <div key={group.label}>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-xs font-bold text-mutedtx uppercase tracking-wide">{group.label}</span>
                <div className="flex-1 h-px bg-borderc" />
              </div>

              <div className="space-y-3.5">
                {group.items.map((item, i) => {
                  const styles = typeStyles[item.type] || typeStyles.message;
                  return (
                    <div key={i} className="flex gap-0 relative">
                      {/* Left column: time + dot + line */}
                      <div className="w-[60px] shrink-0 flex flex-col items-center">
                        <div className="text-[10px] text-mutedtx text-center leading-tight mb-1.5">
                          {item.date}<br />{item.time}
                        </div>
                        <div className={`w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0 z-10 border-2 ${styles.dot}`}>
                          <TimelineTypeIcon type={item.type} />
                        </div>
                        <div className="w-[2px] flex-1 bg-borderc min-h-[20px] mt-1" />
                      </div>

                      {/* Right card */}
                      <div className="flex-1 ml-3 bg-cardbg border border-borderc rounded-lg p-3.5 cursor-pointer transition-colors hover:border-emerald-500/30 hover:bg-secondarybg">
                        <div className="flex justify-between items-start mb-1.5">
                          <div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${styles.badge}`}>
                              {item.type === "match" ? "Match" : item.type === "training" ? "Training" : item.type === "medical" ? "Medical" : item.type === "award" ? "Award" : item.type === "fitness" ? "Fitness" : "Message"}
                            </span>
                          </div>
                          {item.rating && (
                            <div className={`text-base font-extrabold ${item.ratingColor || "text-emerald-400"}`}>{item.rating}</div>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-primarytx">{item.title}</div>
                        <div className="text-xs text-mutedtx mt-1">{item.meta}</div>
                        <div className="text-xs text-mutedtx mt-2 pt-2 border-t border-borderc/50 leading-relaxed">{item.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-4 sticky top-7">
          {/* Season Summary */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="px-4 py-3.5 border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Season Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-0">
              {[
                { label: "Matches", value: "28" },
                { label: "Goals", value: "12", color: "emerald" },
                { label: "Assists", value: "10", color: "blue" },
                { label: "Avg Rating", value: "8.7", color: "emerald" },
                { label: "Training Att.", value: "92%", color: "emerald" },
                { label: "Days Injured", value: "12", color: "yellow" },
                { label: "Awards", value: "4", color: "yellow" },
              ].map((s, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-borderc/50 last:border-b-0 text-xs">
                  <span className="text-mutedtx">{s.label}</span>
                  <span className={`font-bold ${s.color ? `text-${s.color}-400` : "text-primarytx"}`}>{s.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Activity Breakdown */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="px-4 py-3.5 border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Activity Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2.5">
              {[
                { label: "Matches", value: "28", pct: 30, color: "bg-blue-400" },
                { label: "Training", value: "54", pct: 58, color: "bg-emerald-400" },
                { label: "Medical", value: "6", pct: 7, color: "bg-red-400" },
                { label: "Awards", value: "4", pct: 5, color: "bg-yellow-400" },
              ].map((a, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[11px] text-mutedtx mb-1">
                    <span>{a.label}</span>
                    <span>{a.value}</span>
                  </div>
                  <div className="h-[5px] rounded-full bg-borderc overflow-hidden">
                    <div className={`h-full rounded-full ${a.color}`} style={{ width: `${a.pct}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Rating Milestones */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="px-4 py-3.5 border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Rating Milestones</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-0">
              <div className="flex justify-between items-center py-2 border-b border-borderc/50 text-xs">
                <span className="text-mutedtx">Best Rating</span>
                <span className="font-bold text-emerald-400">9.4</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-borderc/50 text-xs">
                <span className="text-mutedtx">vs Sevilla</span>
                <span className="text-[11px] text-mutedtx">Jan 18</span>
              </div>
              <div className="h-2" />
              <div className="flex justify-between items-center py-2 border-b border-borderc/50 text-xs">
                <span className="text-mutedtx">Most Goals</span>
                <span className="font-bold text-emerald-400">2</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-borderc/50 text-xs">
                <span className="text-mutedtx">vs Barcelona</span>
                <span className="text-[11px] text-mutedtx">Feb 8</span>
              </div>
              <div className="h-2" />
              <div className="flex justify-between items-center py-2 border-b border-borderc/50 text-xs">
                <span className="text-mutedtx">Streak</span>
                <span className="font-bold text-yellow-400">5 matches</span>
              </div>
              <div className="flex justify-between items-center py-2 text-xs">
                <span className="text-mutedtx">Scoring</span>
                <span className="text-[11px] text-mutedtx">Goal in last 5</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
