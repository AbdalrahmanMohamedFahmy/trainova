"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Check, Clock, Heart } from "lucide-react";

const weekDays = [
  { name: "Mon", num: "10", today: false, events: [{ label: "Tactical Training", type: "tactical" }, { label: "Fitness Session", type: "fitness" }, { label: "Recovery", type: "recovery" }] },
  { name: "Tue", num: "11", today: false, events: [{ label: "Technical Drills", type: "tactical" }, { label: "Video Analysis", type: "video" }] },
  { name: "Wed", num: "12", today: true, events: [{ label: "Match Simulation", type: "tactical" }, { label: "Strength Training", type: "fitness" }] },
  { name: "Thu", num: "13", today: false, events: [{ label: "Recovery Session", type: "recovery" }, { label: "Tactical Review", type: "tactical" }] },
  { name: "Fri", num: "14", today: false, events: [{ label: "Pre-Match Training", type: "tactical" }, { label: "Team Meeting", type: "tactical" }] },
  { name: "Sat", num: "15", today: false, events: [{ label: "MATCH DAY", type: "match" }] },
  { name: "Sun", num: "16", today: false, events: [{ label: "Rest Day", type: "rest" }] },
];

const eventColors: Record<string, string> = {
  tactical: "bg-blue-500/15 text-blue-400",
  fitness: "bg-emerald-500/15 text-emerald-400",
  recovery: "bg-purple-500/15 text-purple-400",
  video: "bg-yellow-500/15 text-yellow-400",
  match: "bg-red-500/15 text-red-400",
  rest: "bg-gray-500/15 text-mutedtx",
};

export default function PlayerSchedule() {
  return (
    <div className="p-8 space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h1 className="text-2xl font-bold text-primarytx">Schedule</h1>
          <p className="text-sm text-mutedtx mt-1">Your training sessions, matches, and recovery plan</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-mutedtx">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-blue-500/15 border border-blue-400 inline-block" />Tactical
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/15 border border-emerald-400 inline-block" />Fitness
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-red-500/15 border border-red-400 inline-block" />Match
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-purple-500/15 border border-purple-400 inline-block" />Recovery
          </span>
        </div>
      </div>

      {/* Week KPIs */}
      <div className="grid grid-cols-4 gap-3.5">
        {[
          { label: "Sessions This Week", value: "5", icon: Calendar, color: "emerald" },
          { label: "Attended", value: "4/5", icon: Check, color: "blue" },
          { label: "Training Hours", value: "8.5h", icon: Clock, color: "purple" },
          { label: "Matches Upcoming", value: "2", icon: Heart, color: "yellow" },
        ].map((stat) => (
          <Card key={stat.label} className="bg-cardbg border-borderc">
            <CardContent className="p-4">
              <div className={`w-8 h-8 rounded-lg bg-${stat.color}-500/15 flex items-center justify-center mb-2.5`}>
                <stat.icon className={`h-4 w-4 text-${stat.color}-400`} />
              </div>
              <div className="text-[22px] font-extrabold leading-none text-primarytx">{stat.value}</div>
              <div className="text-[11px] text-mutedtx mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Next Match Countdown */}
      <div className="bg-gradient-to-r from-blue-950/40 to-emerald-950/30 border border-emerald-500/20 rounded-xl p-5">
        <div className="text-[11px] text-emerald-400 font-bold uppercase tracking-wide mb-2">Next Match</div>
        <div className="text-xl font-extrabold text-primarytx">vs Real Madrid</div>
        <div className="flex gap-3 text-xs text-mutedtx mt-1.5 flex-wrap">
          <span>🏟 Santiago Bernabéu</span>
          <span>📅 Feb 14, 2026</span>
          <span>⏰ 18:30</span>
          <span>🏆 La Liga – Matchday 25</span>
          <span className="text-red-400">Away</span>
        </div>
        <div className="flex gap-4 mt-3.5">
          {[
            { val: "04", label: "Days" },
            { val: "11", label: "Hours" },
            { val: "28", label: "Minutes" },
          ].map((unit) => (
            <div key={unit.label} className="text-center bg-black/20 rounded-lg px-3.5 py-2.5">
              <div className="text-[22px] font-extrabold text-emerald-400 leading-none">{unit.val}</div>
              <div className="text-[10px] text-mutedtx mt-0.5">{unit.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-primarytx">Feb 10 – Feb 16, 2026</h3>
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 rounded-lg bg-cardbg border border-borderc text-mutedtx flex items-center justify-center hover:bg-secondarybg hover:text-primarytx">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <span className="text-xs text-emerald-400 cursor-pointer px-2.5 py-1 rounded-lg bg-emerald-500/15">This Week</span>
          <button className="w-7 h-7 rounded-lg bg-cardbg border border-borderc text-mutedtx flex items-center justify-center hover:bg-secondarybg hover:text-primarytx">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-2.5">
        {weekDays.map((day) => (
          <div key={day.name} className={`rounded-xl overflow-hidden border ${day.today ? "border-emerald-400" : "border-borderc"} bg-cardbg`}>
            <div className={`text-center py-2.5 px-2.5 border-b border-borderc ${day.today ? "bg-emerald-500/15" : ""}`}>
              <div className="text-[10px] text-mutedtx uppercase tracking-wide">{day.name}</div>
              <div className={`text-lg font-bold leading-none mt-0.5 ${day.today ? "text-emerald-400" : "text-primarytx"}`}>{day.num}</div>
            </div>
            <div className="p-2 space-y-1 min-h-[90px]">
              {day.events.map((ev) => (
                <div key={ev.label} className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer hover:brightness-110 transition-all ${eventColors[ev.type]}`}>
                  {ev.label}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Today's Sessions + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-[18px]">
        {/* Session List */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Today&apos;s Sessions</CardTitle>
            <span className="text-xs text-mutedtx">Wednesday, Feb 12</span>
          </CardHeader>
          <div>
            {[
              { time: "09:00", dur: "120 min", name: "Match Simulation", meta: "Main Pitch · Coach Martinez · 25 players", tag: "Tactical", tagCls: "bg-purple-500/15 text-purple-400", active: true },
              { time: "14:00", dur: "90 min", name: "Strength & Conditioning", meta: "Gym · Fitness Trainer Lopez · 20 players", tag: "Fitness", tagCls: "bg-emerald-500/15 text-emerald-400", active: false },
              { time: "17:00", dur: "60 min", name: "Ice Bath & Recovery", meta: "Recovery Suite · Medical Staff", tag: "Recovery", tagCls: "bg-purple-500/15 text-purple-400", active: false },
            ].map((s, i) => (
              <div key={i} className={`flex gap-3.5 p-3.5 border-b border-borderc/50 last:border-b-0 cursor-pointer transition-colors ${s.active ? "bg-emerald-500/15 border-l-[3px] border-l-emerald-400" : "hover:bg-secondarybg"}`}>
                <div className="w-12 shrink-0 text-center">
                  <div className="text-xs font-bold text-primarytx">{s.time}</div>
                  <div className="text-[10px] text-mutedtx mt-0.5">{s.dur}</div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-primarytx">{s.name}</div>
                  <div className="text-[11px] text-mutedtx mt-1">{s.meta}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold shrink-0 ${s.tagCls}`}>{s.tag}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Session Detail */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Session Details</CardTitle>
            <span className="text-[11px] text-emerald-400">Match Simulation</span>
          </CardHeader>
          <CardContent className="p-[18px] pt-2.5 space-y-0">
            {[
              { label: "Type", value: "Tactical", color: "text-blue-400" },
              { label: "Time", value: "09:00 – 11:00" },
              { label: "Location", value: "Main Pitch" },
              { label: "Coach", value: "Coach Martinez" },
              { label: "Players", value: "25 / 28" },
              { label: "Intensity", value: "Medium-High", color: "text-yellow-400" },
              { label: "Your Status", value: "Confirmed", color: "text-emerald-400" },
            ].map((d, i) => (
              <div key={i} className="flex justify-between items-center py-2.5 border-b border-borderc/50 last:border-b-0 text-sm">
                <span className="text-mutedtx">{d.label}</span>
                <span className={`font-semibold ${d.color || "text-primarytx"}`}>{d.value}</span>
              </div>
            ))}
            <div className="mt-3.5 p-3 rounded-lg bg-secondarybg text-xs text-mutedtx leading-relaxed">
              <strong className="text-primarytx">Session Focus:</strong> 4-3-3 shape vs high press. Work on third-man combinations through midfield. Set piece rehearsal for corners.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance + Upcoming Matches */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
        {/* Attendance */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Attendance This Month</CardTitle>
            <span className="text-xs font-bold text-emerald-400">92%</span>
          </CardHeader>
          <CardContent className="p-[18px]">
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="flex-1 h-2 rounded-full bg-borderc overflow-hidden">
                <div className="h-full rounded-full bg-emerald-400" style={{ width: "92%" }} />
              </div>
              <span className="text-sm font-bold text-emerald-400">22/24</span>
            </div>
            <div className="flex gap-3.5 text-xs text-mutedtx mb-4">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Present: 22</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />Absent: 1</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />Excused: 1</span>
            </div>
            <div className="grid grid-cols-8 gap-2">
              {[
                { date: "Feb 1", type: "present" },
                { date: "Feb 2", type: "present" },
                { date: "Feb 3", type: "present" },
                { date: "Feb 4", type: "absent" },
                { date: "Feb 5", type: "present" },
                { date: "Feb 6", type: "present" },
                { date: "Feb 7", type: "excused" },
                { date: "Feb 8", type: "present" },
              ].map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    d.type === "present" ? "bg-emerald-500/15 border border-emerald-400" :
                    d.type === "absent" ? "bg-red-500/15 border border-red-400" :
                    "bg-yellow-500/15 border border-yellow-400"
                  }`}>
                    {d.type === "present" ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : d.type === "absent" ? (
                      <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    ) : (
                      <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    )}
                  </div>
                  <div className="text-[9px] text-mutedtx">{d.date}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Matches */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Upcoming Matches</CardTitle>
          </CardHeader>
          <CardContent className="p-[18px] pt-2.5 space-y-3">
            {[
              { opp: "Real Madrid", date: "Feb 14, 2026 · 18:30 · Santiago Bernabéu", comp: "La Liga – Matchday 25", type: "Away", typeCls: "bg-red-500/15 text-red-400", highlight: true },
              { opp: "Atletico Madrid", date: "Feb 21, 2026 · 20:00 · Camp Nou", comp: "La Liga – Matchday 26", type: "Home", typeCls: "bg-emerald-500/15 text-emerald-400", highlight: false },
              { opp: "Valencia CF", date: "Feb 28, 2026 · 18:00 · Camp Nou", comp: "La Liga – Matchday 27", type: "Home", typeCls: "bg-emerald-500/15 text-emerald-400", highlight: false },
            ].map((m, i) => (
              <div key={i} className={`p-3 rounded-lg ${m.highlight ? "bg-secondarybg border border-emerald-500/20" : "bg-secondarybg border border-borderc/50"}`}>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="text-sm font-bold text-primarytx">vs {m.opp}</div>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${m.typeCls}`}>{m.type}</span>
                </div>
                <div className="text-xs text-mutedtx">{m.date}</div>
                <div className="text-[11px] text-mutedtx mt-1">{m.comp}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
