"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlayerFitness() {
  const { user } = useAuth();
  const name = user?.showName ?? "Player";

  return (
    <div className="space-y-0">

      {/* Banner */}
      <div className="h-[130px] relative overflow-hidden bg-gradient-to-r from-emerald-950/50 via-blue-950/30 to-purple-950/50">
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(0,208,132,0.35) 30px,rgba(0,208,132,0.35) 31px)" }} />
        <div className="absolute -right-14 -top-14 w-[280px] h-[280px] rounded-full opacity-10" style={{ background: "radial-gradient(circle,rgba(0,208,132,.12),transparent 70%)" }} />
      </div>

      {/* Profile Header */}
      <div className="px-8 -mt-[38px] flex items-end gap-[18px] mb-[26px]">
        <div className="w-[76px] h-[76px] rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 border-[3px] border-primarybg flex items-center justify-center text-2xl font-bold text-white shrink-0 relative">
          {name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
          <div className="w-[14px] h-[14px] rounded-full bg-emerald-400 border-2 border-primarybg absolute bottom-[3px] right-[3px]" />
        </div>
        <div className="pb-2">
          <div className="text-xl font-bold text-primarytx">{name}</div>
          <div className="text-xs text-mutedtx mt-1 flex items-center gap-1">
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Attacking Midfielder &nbsp;·&nbsp; #10 &nbsp;·&nbsp; Age 23
          </div>
          <div className="flex gap-1.5 mt-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Excellent Condition</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-400">AM</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-400">Top Fitness — Squad #2</span>
          </div>
        </div>
        <div className="ml-auto pb-2 text-right">
          <div className="text-[36px] font-extrabold text-emerald-400 leading-none">92%</div>
          <div className="text-[11px] text-mutedtx mt-0.5">Overall Fitness Score</div>
          <div className="text-[11px] text-emerald-400 font-bold mt-0.5">↑ +1% this week</div>
        </div>
      </div>

      <div className="px-8 pb-12 space-y-5">

        {/* KPI Row */}
        <div className="grid grid-cols-5 gap-3.5">
          {[
            { label: "Overall Fitness", value: "92%", color: "emerald", change: "+1% vs last week", up: true },
            { label: "Fatigue Index", value: "28", color: "blue", change: "Down from 35", up: true },
            { label: "Sessions This Week", value: "5", color: "purple", change: "3 done · 2 upcoming", up: null },
            { label: "Avg Weekly Load", value: "7.2", color: "yellow", change: "Medium-High", up: null },
            { label: "Squad Rank", value: "#2", color: "orange", change: "Up from #3", up: true },
          ].map((stat) => (
            <Card key={stat.label} className="bg-cardbg border-borderc overflow-hidden relative">
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-${stat.color}-400`} />
              <CardContent className="p-4">
                <div className={`text-2xl font-extrabold leading-none text-${stat.color}-400`}>{stat.value}</div>
                <div className="text-[11px] text-mutedtx mt-1">{stat.label}</div>
                {stat.change && (
                  <div className={`text-[11px] mt-0.5 ${stat.up === true ? "text-emerald-400" : stat.up === false ? "text-red-400" : "text-mutedtx"}`}>{stat.change}</div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Fitness Metrics + Fatigue Gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-[18px]">

          {/* Left: Core Metrics + Workload */}
          <div className="space-y-[18px]">

            {/* Core Fitness Metrics */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">My Fitness Metrics</CardTitle>
                <span className="text-[11px] text-mutedtx">Set by Fitness Coach · Updated Feb 12</span>
              </CardHeader>
              <CardContent className="p-[18px] space-y-3.5">
                {[
                  { label: "Speed", value: "91%", trend: "+2%", trendUp: true, color: "emerald", sub: "90% · 30m sprint: 3.82s · Max: 35.4 km/h" },
                  { label: "Endurance", value: "87%", trend: "+1%", trendUp: true, color: "blue", sub: "88% · VO₂ max: 58.2 ml/kg/min · Distance avg: 10.8 km" },
                  { label: "Strength", value: "79%", trend: "0%", trendUp: null, color: "purple", sub: "82% · Squat 1RM: 120kg · Needs improvement" },
                  { label: "Agility", value: "93%", trend: "+3%", trendUp: true, color: "yellow", sub: "90% · 5-10-5 drill: 4.44s · Above squad avg" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="text-sm font-semibold text-primarytx">{m.label}</div>
                      <div className="flex items-center gap-2">
                        <span className={`text-base font-extrabold text-${m.color}-400`}>{m.value}</span>
                        <span className={`text-[11px] font-bold ${m.trendUp === true ? "text-emerald-400" : m.trendUp === false ? "text-red-400" : "text-mutedtx"}`}>
                          {m.trendUp === true ? "↑" : m.trendUp === false ? "↓" : "→"} {m.trend}
                        </span>
                      </div>
                    </div>
                    <div className="h-[9px] rounded-full bg-borderc overflow-hidden">
                      <div className="h-full rounded-full relative" style={{ width: m.value, background: `linear-gradient(90deg, ${m.color === "emerald" ? "#00D084" : m.color === "blue" ? "#58A6FF" : m.color === "purple" ? "#BC8CFF" : "#D29922"}, ${m.color === "emerald" ? "#00A066" : m.color === "blue" ? "#0066CC" : m.color === "purple" ? "#7B4FCC" : "#AA7700"})` }} />
                    </div>
                    <div className="text-[11px] text-mutedtx mt-1">Target: {m.sub}</div>
                  </div>
                ))}

                {/* Legend */}
                <div className="mt-4 p-3 rounded-lg bg-secondarybg flex gap-4 flex-wrap text-[11px] text-mutedtx">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />Excellent (90%+)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-400 inline-block" />Good (80–89%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />Fair (70–79%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />Needs Work (&lt;70%)</span>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Workload */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Weekly Training Load</CardTitle>
                <div className="flex gap-3 text-[11px] text-mutedtx">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-[3px] rounded bg-emerald-400 inline-block" />This Week</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-[3px] rounded bg-borderc inline-block" />Last Week</span>
                </div>
              </CardHeader>
              <CardContent className="p-[18px]">
                <div className="flex gap-5 mb-4">
                  <div><div className="text-[11px] text-mutedtx">This Week</div><div className="text-lg font-extrabold text-emerald-400">2,310 AU</div></div>
                  <div><div className="text-[11px] text-mutedtx">Last Week</div><div className="text-lg font-extrabold text-mutedtx">2,140 AU</div></div>
                  <div><div className="text-[11px] text-mutedtx">Avg Intensity</div><div className="text-lg font-extrabold text-yellow-400">7.2 / 10</div></div>
                </div>
                <div className="flex items-end gap-2 h-[110px]">
                  {[
                    { day: "Mon", tw: 65, lw: 58, val: "480" },
                    { day: "Tue", tw: 62, lw: 55, val: "390" },
                    { day: "Wed", tw: 88, lw: 68, val: "640" },
                    { day: "Thu", tw: 42, lw: 38, val: "310" },
                    { day: "Fri", tw: 0, lw: 0, val: "—" },
                    { day: "Sat", tw: 0, lw: 0, val: "—" },
                    { day: "Sun", tw: 0, lw: 8, val: "—" },
                  ].map((d) => (
                    <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-t-md bg-borderc opacity-40" style={{ height: `${d.lw}%`, minHeight: d.lw > 0 ? 2 : 0 }} />
                      <div className={`w-full rounded-t-md ${d.tw > 0 ? "bg-emerald-400" : ""}`} style={{ height: `${d.tw}%`, minHeight: d.tw > 0 ? 2 : 0 }} />
                      <div className="text-[10px] text-mutedtx font-bold">{d.val}</div>
                      <div className="text-[9px] text-mutedtx">{d.day}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right: Fatigue + Sessions + Radar */}
          <div className="space-y-[18px]">

            {/* Fatigue Gauge */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Current Fatigue Level</CardTitle>
              </CardHeader>
              <CardContent className="p-[18px]">
                <div className="flex flex-col items-center py-5">
                  <div className="relative w-[140px] h-[140px]">
                    <svg className="-rotate-90" width="140" height="140" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#30363D" strokeWidth="12" strokeDasharray="339.3" strokeDashoffset="0" />
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#00D084" strokeWidth="12" strokeLinecap="round" strokeDasharray="95 339" strokeDashoffset="0" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-[26px] font-extrabold text-emerald-400 leading-none">28</div>
                      <div className="text-[10px] text-mutedtx mt-0.5">/ 100</div>
                    </div>
                  </div>
                  <div className="mt-2.5 text-sm font-bold px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400">● Low Fatigue</div>
                  <div className="text-xs text-mutedtx mt-1.5 text-center">You&apos;re well-rested and ready for high-intensity training</div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[
                    { value: "8.1h", label: "Avg Sleep", color: "emerald" },
                    { value: "68", label: "Resting HR", color: "blue" },
                    { value: "Good", label: "HRV Status", color: "emerald" },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-2.5 rounded-lg bg-secondarybg">
                      <div className={`text-sm font-extrabold text-${s.color}-400`}>{s.value}</div>
                      <div className="text-[10px] text-mutedtx">{s.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Upcoming Sessions</CardTitle>
                <span className="text-xs text-emerald-400 cursor-pointer">Full Schedule</span>
              </CardHeader>
              <div className="px-[18px]">
                {[
                  { day: "12", month: "Feb", name: "Match Simulation", meta: "09:00 · Main Pitch · 120 min", tag: "Tactical", tagCls: "bg-purple-500/15 text-purple-400" },
                  { day: "12", month: "Feb", name: "Strength & Conditioning", meta: "14:00 · Gym · 90 min", tag: "Strength", tagCls: "bg-red-500/15 text-red-400" },
                  { day: "13", month: "Feb", name: "Tactical Review & Recovery", meta: "14:00 · Main Pitch · 60 min", tag: "Recovery", tagCls: "bg-gray-500/15 text-mutedtx" },
                  { day: "15", month: "Feb", name: "vs Real Madrid", meta: "18:30 · Away · Santiago Bernabéu", tag: "Match", tagCls: "bg-red-500/15 text-red-400", highlight: true },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3.5 py-3 border-b border-borderc/50 last:border-b-0">
                    <div className={`w-11 h-11 rounded-lg flex flex-col items-center justify-center shrink-0 ${s.highlight ? "bg-red-500/15" : "bg-secondarybg"}`}>
                      <div className={`text-sm font-extrabold leading-none ${s.highlight ? "text-red-400" : "text-primarytx"}`}>{s.day}</div>
                      <div className={`text-[9px] uppercase leading-none mt-0.5 ${s.highlight ? "text-red-400" : "text-mutedtx"}`}>{s.month}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-primarytx">{s.name}</div>
                      <div className="text-[11px] text-mutedtx mt-0.5 truncate">{s.meta}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${s.tagCls}`}>{s.tag}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Squad Fitness Rank */}
            <Card className="bg-cardbg border-borderc">
              <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
                <CardTitle className="text-sm font-semibold text-primarytx">Squad Fitness Rank</CardTitle>
                <span className="text-[11px] text-mutedtx">AM Position</span>
              </CardHeader>
              <CardContent className="p-[18px] pt-2.5">
                <div className="flex gap-3 mb-2.5 text-[11px] text-mutedtx">
                  <span className="flex items-center gap-1"><span className="w-2 h-[3px] rounded bg-emerald-400 inline-block" />You</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-[3px] rounded bg-mutedtx inline-block" />Squad Avg</span>
                </div>
                {[
                  { label: "Speed", you: "91%", youPct: 91, avg: "83%", avgPct: 83, color: "emerald", avgColor: "mutedtx" },
                  { label: "Endurance", you: "87%", youPct: 87, avg: "82%", avgPct: 82, color: "emerald", avgColor: "mutedtx" },
                  { label: "Strength", you: "79%", youPct: 79, avg: "83%", avgPct: 83, color: "yellow", avgColor: "mutedtx" },
                ].map((r) => (
                  <div key={r.label} className="mb-3 last:mb-0">
                    <div className="text-[11px] text-mutedtx mb-1.5">{r.label}</div>
                    <div className="flex items-center gap-2.5 mb-0.5">
                      <span className={`text-xs font-bold text-${r.color}-400`}>You</span>
                      <div className="flex-1 h-[6px] rounded-full bg-borderc overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${r.youPct}%`, background: r.color === "emerald" ? "#00D084" : r.color === "yellow" ? "#D29922" : "#00D084" }} />
                      </div>
                      <span className={`text-xs font-bold w-8 text-right text-${r.color}-400`}>{r.you}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs text-mutedtx">Avg</span>
                      <div className="flex-1 h-[6px] rounded-full bg-borderc overflow-hidden">
                        <div className="h-full rounded-full bg-mutedtx" style={{ width: `${r.avgPct}%` }} />
                      </div>
                      <span className="text-xs font-bold text-mutedtx w-8 text-right">{r.avg}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>
        </div>

        {/* 12-Week Fitness Trend */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">12-Week Fitness Trend</CardTitle>
            <div className="flex gap-2">
              <button className="px-2.5 py-1 rounded-lg text-[11px] border border-borderc text-mutedtx hover:bg-secondarybg">4 Weeks</button>
              <button className="px-2.5 py-1 rounded-lg text-[11px] bg-emerald-500/15 text-emerald-400 border border-emerald-400">12 Weeks</button>
            </div>
          </CardHeader>
          <CardContent className="p-[18px]">
            <div className="flex gap-6 mb-4">
              {[
                { label: "Season High", value: "94%", color: "text-emerald-400" },
                { label: "Season Low", value: "76%", color: "text-yellow-400" },
                { label: "Current", value: "92%", color: "text-emerald-400" },
                { label: "Trend", value: "↑ Improving", color: "text-emerald-400" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-[11px] text-mutedtx">{s.label}</div>
                  <div className={`text-lg font-extrabold ${s.color}`}>{s.value}</div>
                </div>
              ))}
            </div>
            <svg className="w-full h-[120px]" viewBox="0 0 800 120" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fitnessTrend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D084" stopOpacity=".3" />
                  <stop offset="100%" stopColor="#00D084" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="30" x2="800" y2="30" stroke="#30363D" strokeWidth="1" />
              <line x1="0" y1="60" x2="800" y2="60" stroke="#30363D" strokeWidth="1" />
              <line x1="0" y1="90" x2="800" y2="90" stroke="#30363D" strokeWidth="1" />
              <text x="4" y="28" fontSize="9" fill="#484F58">90%</text>
              <text x="4" y="58" fontSize="9" fill="#484F58">80%</text>
              <text x="4" y="88" fontSize="9" fill="#484F58">70%</text>
              <path d="M 50 105 L 116 90 L 183 82 L 250 95 L 316 78 L 383 60 L 450 72 L 516 50 L 583 45 L 650 35 L 716 28 L 783 18 L 783 120 L 50 120 Z" fill="url(#fitnessTrend)" />
              <polyline points="50,105 116,90 183,82 250,95 316,78 383,60 450,72 516,50 583,45 650,35 716,28 783,18" fill="none" stroke="#00D084" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {[[50,105],[116,90],[183,82],[250,95],[316,78],[383,60],[450,72],[516,50],[583,45],[650,35],[716,28],[783,18]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={i === 11 ? 4.5 : 3.5} fill={i === 3 ? "#D29922" : "#00D084"} stroke={i === 11 ? "#0D1117" : undefined} strokeWidth={i === 11 ? 2 : 0} />
              ))}
            </svg>
            <div className="flex justify-between text-[10px] text-mutedtx mt-1.5 px-0.5">
              <span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb W1</span><span>Feb W2</span>
            </div>
          </CardContent>
        </Card>

        {/* Personal Bests + Training Log */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
          {/* Personal Bests */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Personal Bests</CardTitle>
              <span className="text-[11px] text-mutedtx">This Season</span>
            </CardHeader>
            <div className="px-[18px]">
              {[
                { name: "Top Speed", value: "35.4 km/h", prev: "Prev: 34.8 km/h", date: "Jan 18, 2026 · vs Sevilla", color: "emerald" },
                { name: "Distance in a Match", value: "11.6 km", prev: "Prev: 11.2 km", date: "Feb 8, 2026 · vs Barcelona", color: "blue" },
                { name: "Squat 1RM", value: "120 kg", prev: "Prev: 112 kg", date: "Jan 22, 2026 · Gym Test", color: "purple" },
                { name: "5-10-5 Agility Drill", value: "4.44s", prev: "Prev: 4.58s", date: "Dec 10, 2025 · Testing Day", color: "yellow" },
                { name: "VO₂ Max", value: "58.2", prev: "ml/kg/min", date: "Jan 6, 2026 · Fitness Test", color: "emerald" },
              ].map((pb, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-borderc/50 last:border-b-0">
                  <div className={`w-9 h-9 rounded-lg bg-${pb.color}-500/15 flex items-center justify-center shrink-0`}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-primarytx">{pb.name}</div>
                    <div className="text-[11px] text-mutedtx mt-0.5">{pb.date}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-extrabold text-${pb.color}-400`}>{pb.value}</div>
                    <div className="text-[11px] text-mutedtx">{pb.prev}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Training Log */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">My Training Log</CardTitle>
              <span className="text-xs text-emerald-400 cursor-pointer">View All</span>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[11px] text-mutedtx font-semibold uppercase tracking-wide">
                    <th className="text-left py-2.5 px-3 border-b border-borderc">Date</th>
                    <th className="text-left py-2.5 px-3 border-b border-borderc">Session</th>
                    <th className="text-left py-2.5 px-3 border-b border-borderc">Load</th>
                    <th className="text-left py-2.5 px-3 border-b border-borderc">RPE</th>
                    <th className="text-left py-2.5 px-3 border-b border-borderc">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: "Feb 11", session: "Technical Drills", type: "Cardio", typeCls: "bg-blue-500/15 text-blue-400", load: "Med", loadCls: "text-yellow-400", loadDot: "bg-yellow-400", rpe: "6", rpeCls: "bg-yellow-500/15 text-yellow-400", dur: "90 min" },
                    { date: "Feb 10", session: "Match Simulation", type: "Tactical", typeCls: "bg-purple-500/15 text-purple-400", load: "High", loadCls: "text-red-400", loadDot: "bg-red-400", rpe: "8", rpeCls: "bg-red-500/15 text-red-400", dur: "120 min" },
                    { date: "Feb 8", session: "vs FC Barcelona", type: "Match", typeCls: "bg-red-500/15 text-red-400", load: "Max", loadCls: "text-red-400", loadDot: "bg-red-400", rpe: "9", rpeCls: "bg-red-500/15 text-red-400", dur: "90 min" },
                    { date: "Feb 7", session: "Pre-Match", type: "Recovery", typeCls: "bg-gray-500/15 text-mutedtx", load: "Low", loadCls: "text-emerald-400", loadDot: "bg-emerald-400", rpe: "3", rpeCls: "bg-emerald-500/15 text-emerald-400", dur: "45 min" },
                    { date: "Feb 6", session: "Gym S&C", type: "Strength", typeCls: "bg-red-500/15 text-red-400", load: "High", loadCls: "text-red-400", loadDot: "bg-red-400", rpe: "8", rpeCls: "bg-red-500/15 text-red-400", dur: "90 min" },
                    { date: "Feb 5", session: "Training", type: "Tactical", typeCls: "bg-purple-500/15 text-purple-400", load: "Med", loadCls: "text-yellow-400", loadDot: "bg-yellow-400", rpe: "6", rpeCls: "bg-yellow-500/15 text-yellow-400", dur: "120 min" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-secondarybg transition-colors">
                      <td className="py-3 px-3 text-sm text-mutedtx border-b border-borderc/50">{row.date}</td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold mr-1.5 ${row.typeCls}`}>{row.type}</span>
                        {row.session}
                      </td>
                      <td className="py-3 px-3 text-sm border-b border-borderc/50">
                        <span className={`w-2 h-2 rounded-full inline-block mr-1 ${row.loadDot}`} />
                        <span className={`font-bold ${row.loadCls}`}>{row.load}</span>
                      </td>
                      <td className="py-3 px-3 border-b border-borderc/50">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${row.rpeCls}`}>{row.rpe}</span>
                      </td>
                      <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.dur}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Goals & Coach Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
          {/* Goals */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Goals &amp; Targets</CardTitle>
              <span className="text-[11px] text-mutedtx">Set by Fitness Coach</span>
            </CardHeader>
            <CardContent className="p-[18px] pt-2.5 space-y-2.5">
              {[
                { name: "Top Speed Target", meta: "Reach 35 km/h+ in a competitive match", progress: 100, current: "35.4 km/h ✓", badge: "✓ Achieved", badgeCls: "bg-emerald-500/15 text-emerald-400", progColor: "bg-emerald-400" },
                { name: "Strength — Squat 1RM", meta: "Reach 130kg squat by end of February", progress: 92, current: "120 kg / 130 kg", badge: "In Progress", badgeCls: "bg-yellow-500/15 text-yellow-400", progColor: "bg-yellow-400" },
                { name: "Endurance — VO₂ Max", meta: "Reach VO₂ max of 60 ml/kg/min by March", progress: 97, current: "58.2 / 60 ml/kg/min", badge: "In Progress", badgeCls: "bg-yellow-500/15 text-yellow-400", progColor: "bg-blue-400" },
                { name: "Attendance Rate", meta: "Attend at least 90% of all fitness sessions", progress: 100, current: "94% ✓", badge: "✓ Achieved", badgeCls: "bg-emerald-500/15 text-emerald-400", progColor: "bg-emerald-400" },
                { name: "Body Composition", meta: "Reduce body fat to 7.5% by end of season", progress: 53, current: "8.4% / 7.5%", badge: "Planned", badgeCls: "bg-gray-500/15 text-mutedtx", progColor: "bg-mutedtx" },
              ].map((g, i) => (
                <div key={i} className={`p-3.5 rounded-lg border ${g.progress === 100 ? "bg-emerald-500/5 border-emerald-500/20" : "bg-secondarybg border-borderc/50"}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-sm font-semibold text-primarytx">{g.name}</div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${g.badgeCls}`}>{g.badge}</span>
                  </div>
                  <div className="text-[11px] text-mutedtx mb-2">{g.meta}</div>
                  <div className="h-1.5 rounded-full bg-borderc overflow-hidden">
                    <div className={`h-full rounded-full ${g.progColor}`} style={{ width: `${g.progress}%` }} />
                  </div>
                  <div className="flex justify-between text-[11px] text-mutedtx mt-1">
                    <span>{g.current}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Fitness Coach Notes */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Fitness Coach Notes</CardTitle>
              <span className="text-[11px] text-mutedtx">Read only</span>
            </CardHeader>
            <CardContent className="p-[18px] pt-2.5 space-y-2.5">
              {[
                { from: "Fitness Coach Lopez", date: "Feb 10, 2026", color: "border-emerald-400", text: "Excellent week Carlos. Your endurance numbers are tracking perfectly. Keep the current load — we'll increase strength work next week to push toward the 130kg squat target before the Madrid game." },
                { from: "Fitness Coach Lopez", date: "Feb 6, 2026", color: "border-blue-400", text: "Great S&C session. Your RPE scores are consistent with actual load — that's a sign of great body awareness. Add 10-min static stretching post-gym to help with recovery." },
                { from: "Nutritionist", date: "Feb 5, 2026", color: "border-yellow-400", text: "Increase carbohydrate intake on strength training days (target 7g/kg). Post-session protein within 30 min is critical. Current plan is good — just needs timing optimization." },
              ].map((note, i) => (
                <div key={i} className={`p-3.5 rounded-lg bg-secondarybg border-l-[3px] ${note.color}`}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                      {note.from}
                    </span>
                    <span className="text-[11px] text-mutedtx">{note.date}</span>
                  </div>
                  <p className="text-sm text-primarytx leading-relaxed">{note.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
