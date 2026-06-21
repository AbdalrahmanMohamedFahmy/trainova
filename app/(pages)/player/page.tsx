"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, Calendar, Heart, Activity, Zap, ArrowUp, ArrowDown, Clock } from "lucide-react";

interface Session {
  day: string;
  month: string;
  name: string;
  time: string;
  location: string;
  type: string;
}

interface TimelineEvent {
  icon: string;
  color: string;
  title: string;
  time: string;
}

const sessions: Session[] = [
  { day: "10", month: "Feb", name: "Tactical Training", time: "09:00 – 11:00", location: "Main Pitch", type: "tactical" },
  { day: "11", month: "Feb", name: "Technical Drills", time: "10:00 – 12:00", location: "Training A", type: "fitness" },
  { day: "12", month: "Feb", name: "Video Analysis Session", time: "16:00 – 17:00", location: "Media Room", type: "video" },
  { day: "14", month: "Feb", name: "vs Real Madrid", time: "18:30", location: "Santiago Bernabéu", type: "match" },
];

const timelineEvents: TimelineEvent[] = [
  { icon: "check", color: "green", title: "Rated 9.1 vs FC Barcelona", time: "Feb 8, 2026" },
  { icon: "calendar", color: "blue", title: "Completed Strength Session", time: "Feb 6, 2026" },
  { icon: "star", color: "yellow", title: "Player of the Match Award", time: "Feb 1, 2026" },
  { icon: "heart", color: "green", title: "Medical Checkup Passed", time: "Jan 28, 2026" },
  { icon: "message", color: "blue", title: "Video Analysis Session Completed", time: "Jan 25, 2026" },
];

function SessionTag({ type }: { type: string }) {
  const styles: Record<string, string> = {
    tactical: "bg-blue-500/10 text-blue-400",
    fitness: "bg-emerald-500/10 text-emerald-400",
    recovery: "bg-purple-500/10 text-purple-400",
    video: "bg-yellow-500/10 text-yellow-400",
    match: "bg-red-500/10 text-red-400",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${styles[type] || styles.tactical}`}>
      {type === "tactical" ? "Tactical" : type === "fitness" ? "Fitness" : type === "video" ? "Analysis" : type === "match" ? "Match" : type}
    </span>
  );
}

function TimelineDot({ color }: { color: string }) {
  const colors: Record<string, string> = {
    green: "bg-emerald-500/15 border-emerald-500 text-emerald-400",
    blue: "bg-blue-500/15 border-blue-500 text-blue-400",
    yellow: "bg-yellow-500/15 border-yellow-500 text-yellow-400",
    red: "bg-red-500/15 border-red-500 text-red-400",
  };
  return (
    <div className={`w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 z-10 border ${colors[color]}`}>
      <div className="w-2 h-2 rounded-full bg-current" />
    </div>
  );
}

export default function PlayerDashboard() {
  const { user } = useAuth();
  const name = user?.showName ?? "Player";

  return (
    <div className="space-y-0">

      {/* Profile Banner */}
      <div className="h-[160px] relative overflow-hidden bg-gradient-to-r from-emerald-950/60 via-blue-950/40 to-purple-950/60">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(0,208,132,0.3) 30px, rgba(0,208,132,0.3) 31px)",
          }}
        />
      </div>

      {/* Profile Header */}
      <div className="px-8 -mt-10 flex items-end gap-5 mb-7">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 border-[3px] border-primarybg flex items-center justify-center text-2xl font-bold text-white shrink-0 relative">
          {name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
          <div className="w-4 h-4 rounded-full bg-emerald-400 border-2 border-primarybg absolute bottom-1 right-1" />
        </div>
        <div className="pb-2">
          <h1 className="text-[22px] font-bold text-primarytx">{name}</h1>
          <p className="text-sm text-mutedtx mt-0.5 flex items-center gap-2">
            <span>Attacking Midfielder</span>
            <span>•</span>
            <span>#10</span>
            <span>•</span>
            <span>Age 23</span>
          </p>
          <div className="flex gap-1.5 mt-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Active</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-400">AM</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-yellow-500/15 text-yellow-400">Top Scorer</span>
          </div>
        </div>
        <div className="ml-auto pb-2 text-center">
          <div className="text-4xl font-extrabold text-emerald-400 leading-none">8.7</div>
          <div className="text-[11px] text-mutedtx mt-0.5">Season Rating</div>
        </div>
      </div>

      <div className="px-8 pb-8 space-y-6">

        {/* KPI Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Goals", value: "12", change: "+3 this month", color: "emerald", icon: Activity },
            { label: "Assists", value: "10", change: "+2 this month", color: "blue", icon: TrendingUp },
            { label: "Matches", value: "28", change: "This season", color: "purple", icon: Calendar },
            { label: "Minutes Played", value: "2,340", change: "Total this season", color: "yellow", icon: Clock },
          ].map((stat) => (
            <Card key={stat.label} className="bg-cardbg border-borderc">
              <CardContent className="p-4">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2.5 bg-${stat.color}-500/15`}>
                  <stat.icon className={`h-4 w-4 text-${stat.color}-400`} />
                </div>
                <div className="text-[11px] text-mutedtx mb-1">{stat.label}</div>
                <div className="text-2xl font-bold text-primarytx">{stat.value}</div>
                <div className={`text-[11px] mt-1 ${stat.change.includes("+") ? "text-emerald-400" : "text-mutedtx"}`}>{stat.change}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">

          {/* Left Column */}
          <div className="space-y-5">

            {/* Recent Performance */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Recent Performance</CardTitle>
                <span className="text-xs text-emerald-400 cursor-pointer">View History</span>
              </CardHeader>
              <CardContent className="p-[18px]">
                <div className="flex gap-5 mb-3">
                  {[
                    { label: "Last Match", value: "9.1", color: "text-emerald-400" },
                    { label: "5-Match Avg", value: "8.6", color: "text-blue-400" },
                    { label: "Season Avg", value: "8.3", color: "text-primarytx" },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <div className="text-[11px] text-mutedtx">{item.label}</div>
                      <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
                    </div>
                  ))}
                </div>
                <div className="h-[120px] relative">
                  <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D084" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#00D084" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 0 70 L 60 60 L 120 45 L 180 50 L 240 30 L 300 20 L 360 10 L 400 10 L 400 100 L 0 100 Z" fill="url(#perfGrad)" />
                    <polyline points="0,70 60,60 120,45 180,50 240,30 300,20 360,10 400,10" fill="none" stroke="#00D084" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    {[70, 60, 45, 50, 30, 20, 10, 10].map((cy, i) => (
                      <circle key={i} cx={i * 60} cy={cy} r={i === 7 ? 6 : 4} fill="#00D084" stroke={i === 7 ? "#0D1117" : undefined} strokeWidth={i === 7 ? 2 : 0} />
                    ))}
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] text-mutedtx mt-1 px-0.5">
                  {["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"].map((m) => <span key={m}>{m}</span>)}
                </div>
              </CardContent>
            </Card>

            {/* Fitness Status */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Fitness Status</CardTitle>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Excellent</span>
              </CardHeader>
              <CardContent className="p-[18px]">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Overall", value: "94%", color: "text-emerald-400" },
                    { label: "Stamina", value: "92%", color: "text-blue-400" },
                    { label: "Recovery", value: "88%", color: "text-yellow-400" },
                  ].map((item) => (
                    <div key={item.label} className="text-center p-3 rounded-lg bg-secondarybg">
                      <div className={`text-lg font-bold ${item.color}`}>{item.value}</div>
                      <div className="text-[11px] text-mutedtx">{item.label}</div>
                    </div>
                  ))}
                </div>
                {[
                  { label: "Speed", value: "91%", color: "bg-emerald-400" },
                  { label: "Endurance", value: "87%", color: "bg-blue-400" },
                  { label: "Strength", value: "79%", color: "bg-purple-400" },
                  { label: "Agility", value: "93%", color: "bg-yellow-400" },
                ].map((item) => (
                  <div key={item.label} className="mb-3.5 last:mb-0">
                    <div className="flex justify-between text-xs text-mutedtx mb-1">
                      <span>{item.label}</span>
                      <span className="font-bold text-primarytx">{item.value}</span>
                    </div>
                    <div className="h-[6px] rounded-full bg-borderc overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.value }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>

          {/* Right Column */}
          <div className="space-y-5">

            {/* Upcoming Sessions */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Upcoming Sessions</CardTitle>
                <span className="text-xs text-emerald-400 cursor-pointer">View All</span>
              </CardHeader>
              <CardContent className="px-[18px] pt-2 pb-[18px] space-y-0">
                {sessions.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 border-b border-borderc/50 last:border-b-0">
                    <div className="w-10 h-10 rounded-lg bg-secondarybg flex flex-col items-center justify-center shrink-0">
                      <div className="text-sm font-bold text-primarytx leading-none">{s.day}</div>
                      <div className="text-[9px] text-mutedtx uppercase leading-none mt-0.5">{s.month}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-primarytx">{s.name}</div>
                      <div className="text-[11px] text-mutedtx mt-0.5 truncate">{s.time} • {s.location}</div>
                    </div>
                    <SessionTag type={s.type} />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Medical Status */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Medical Status</CardTitle>
              </CardHeader>
              <CardContent className="p-[18px] space-y-3">
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-secondarybg border border-borderc/50">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <Heart className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-primarytx">Overall Health</div>
                    <div className="text-[11px] text-mutedtx">Last checkup: Feb 5, 2026</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Fit</span>
                </div>
                <p className="text-xs text-mutedtx">No active injuries</p>
                <button className="w-full text-xs font-medium py-2 px-3 rounded-lg border border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx transition-colors">
                  View Full Medical History
                </button>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Bottom Section: Coach Feedback + Timeline */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {/* Coach Feedback */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Coach Feedback</CardTitle>
              <span className="text-xs text-emerald-400 cursor-pointer">All Notes</span>
            </CardHeader>
            <CardContent className="px-[18px] pt-2 pb-[18px] space-y-2.5">
              {[
                { from: "Head Coach", date: "Feb 8, 2026", text: "Excellent positioning in the last match. Continue pressing high when we lose possession in the final third.", color: "border-emerald-400" },
                { from: "Fitness Coach", date: "Feb 6, 2026", text: "Good recovery numbers. Consider adding 15 min of extra stretching after sessions this week.", color: "border-blue-400" },
                { from: "Analyst", date: "Feb 5, 2026", text: "Your movement into space between lines created 3 key chances. Focus on the same pattern vs Real Madrid.", color: "border-yellow-400" },
              ].map((fb, i) => (
                <div key={i} className={`p-3.5 rounded-lg bg-secondarybg border-l-[3px] ${fb.color}`}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-emerald-400">{fb.from}</span>
                    <span className="text-[11px] text-mutedtx">{fb.date}</span>
                  </div>
                  <p className="text-sm text-primarytx leading-relaxed">{fb.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">My Timeline</CardTitle>
            </CardHeader>
            <CardContent className="px-[18px] pt-2 pb-[18px]">
              {timelineEvents.map((ev, i) => (
                <div key={i} className="flex gap-3 pb-4 relative last:pb-0">
                  {i < timelineEvents.length - 1 && (
                    <div className="absolute left-[15px] top-[30px] bottom-0 w-px bg-borderc" />
                  )}
                  <TimelineDot color={ev.color} />
                  <div className="flex-1 pb-1">
                    <div className="text-sm font-medium text-primarytx">{ev.title}</div>
                    <div className="text-[11px] text-mutedtx mt-0.5">{ev.time}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  );
}
