"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlayerPerformance() {
  const { user } = useAuth();
  const name = user?.showName ?? "Player";

  return (
    <div className="space-y-0">

      {/* Banner */}
      <div className="h-[130px] relative overflow-hidden bg-gradient-to-r from-emerald-950/50 via-blue-950/30 to-purple-950/50">
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(0,208,132,0.3) 30px,rgba(0,208,132,0.3) 31px)" }} />
      </div>

      {/* Profile Header */}
      <div className="px-8 -mt-[36px] flex items-end gap-[18px] mb-6">
        <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 border-[3px] border-primarybg flex items-center justify-center text-[22px] font-bold text-white shrink-0">
          {name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
        </div>
        <div className="pb-1.5">
          <div className="text-xl font-bold text-primarytx">{name}</div>
          <div className="text-xs text-mutedtx mt-0.5">Attacking Midfielder &nbsp;•&nbsp; #10 &nbsp;•&nbsp; Age 23</div>
          <div className="flex gap-1.5 mt-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">Active</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-400">AM</span>
          </div>
        </div>
        <div className="ml-auto flex items-end gap-3 pb-1.5">
          <button className="text-xs font-medium py-1.5 px-3.5 rounded-lg border border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx transition-colors flex items-center gap-1.5">
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export PDF
          </button>
          <div className="text-center">
            <div className="text-[32px] font-extrabold text-emerald-400 leading-none">8.7</div>
            <div className="text-[11px] text-mutedtx">Season Rating</div>
          </div>
        </div>
      </div>

      <div className="px-8 pb-10 space-y-5">

        {/* Period Tabs */}
        <div className="flex gap-1.5">
          {["Last Match", "Last 5 Matches", "Last 10 Matches", "Full Season"].map((tab, i) => (
            <button key={tab} className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-colors ${i === 1 ? "bg-emerald-500/15 text-emerald-400 border-emerald-400" : "border-borderc text-mutedtx hover:bg-secondarybg hover:text-primarytx"}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-5 gap-3.5">
          {[
            { label: "Goals", value: "12", change: "+3 this month", color: "emerald", icon: "goal" },
            { label: "Assists", value: "10", change: "+2 this month", color: "blue", icon: "assist" },
            { label: "Pass Accuracy", value: "87%", change: "+2%", color: "purple", icon: "pass" },
            { label: "Key Passes / 90", value: "3.4", change: "+0.3", color: "yellow", icon: "key" },
            { label: "Distance (km/match)", value: "10.8", change: "-0.2", color: "orange", icon: "dist" },
          ].map((stat) => (
            <Card key={stat.label} className="bg-cardbg border-borderc">
              <CardContent className="p-4">
                <div className="text-[26px] font-extrabold leading-none text-primarytx">{stat.value}</div>
                <div className="text-[11px] text-mutedtx mt-1">{stat.label}</div>
                <div className={`text-[11px] mt-0.5 ${stat.change.startsWith("+") ? "text-emerald-400" : "text-red-400"}`}>{stat.change}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rating Trend + Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-[18px]">
          {/* Rating Trend */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Match Rating Trend</CardTitle>
              <span className="text-xs text-mutedtx">Last 8 matches</span>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="flex gap-5 mb-3.5">
                {[
                  { label: "Peak", value: "9.4", color: "text-emerald-400" },
                  { label: "Average", value: "8.7", color: "text-blue-400" },
                  { label: "Lowest", value: "7.5", color: "text-mutedtx" },
                  { label: "Last", value: "9.1", color: "text-emerald-400" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-[11px] text-mutedtx">{item.label}</div>
                    <div className={`text-lg font-bold ${item.color}`}>{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden rounded-lg">
                <svg className="w-full h-[160px]" viewBox="0 0 500 160" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="ratingGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00D084" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#00D084" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="40" x2="500" y2="40" stroke="#30363D" strokeWidth="1" />
                  <line x1="0" y1="80" x2="500" y2="80" stroke="#30363D" strokeWidth="1" />
                  <line x1="0" y1="120" x2="500" y2="120" stroke="#30363D" strokeWidth="1" />
                  <path d="M 0 130 L 63 100 L 125 70 L 188 85 L 250 45 L 312 30 L 375 55 L 437 20 L 500 25 L 500 160 L 0 160 Z" fill="url(#ratingGrad)" />
                  <polyline points="0,130 63,100 125,70 188,85 250,45 312,30 375,55 437,20 500,25" fill="none" stroke="#00D084" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {[130, 100, 70, 85, 45, 30, 55, 20, 25].map((cy, i) => (
                    <circle key={i} cx={i * 62.5} cy={cy} r={i === 8 ? 6 : 4} fill="#00D084" stroke={i === 8 ? "#0D1117" : undefined} strokeWidth={i === 8 ? 2 : 0} />
                  ))}
                  {[130, 100, 70, 85, 45, 30, 55, 20, 25].map((cy, i) => (
                    <text key={i} x={i * 62.5 + 4} y={cy + 22} fontSize="9" fill="#484F58">{["7.5","7.9","8.3","8.1","8.8","9.1","8.6","9.4","9.1"][i]}</text>
                  ))}
                </svg>
              </div>
              <div className="flex justify-between text-[10px] text-mutedtx mt-1 px-0.5">
                {["M1","M2","M3","M4","M5","M6","M7","M8","M9"].map(m => <span key={m}>{m}</span>)}
              </div>
            </CardContent>
          </Card>

          {/* Radar Attributes */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Player Attributes</CardTitle>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="flex justify-center py-2">
                <svg width="220" height="200" viewBox="0 0 220 200">
                  <line x1="110" y1="10" x2="110" y2="190" stroke="#30363D" strokeWidth="1" />
                  <line x1="20" y1="60" x2="200" y2="140" stroke="#30363D" strokeWidth="1" />
                  <line x1="200" y1="60" x2="20" y2="140" stroke="#30363D" strokeWidth="1" />
                  <polygon points="110,28 168,61 168,127 110,160 52,127 52,61" fill="none" stroke="#30363D" strokeWidth="1" />
                  <polygon points="110,46 155,72 155,118 110,144 65,118 65,72" fill="none" stroke="#30363D" strokeWidth="1" />
                  <polygon points="110,64 143,82 143,108 110,128 77,108 77,82" fill="none" stroke="#30363D" strokeWidth="1" />
                  <polygon points="110,82 131,93 131,99 110,112 89,99 89,93" fill="none" stroke="#30363D" strokeWidth="1" />
                  <polygon points="110,30 163,66 158,120 110,155 58,116 57,63" fill="rgba(0,208,132,.2)" stroke="#00D084" strokeWidth="2" />
                  {[[110,30],[163,66],[158,120],[110,155],[58,116],[57,63]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="4" fill="#00D084" />
                  ))}
                  {[
                    { x: 100, y: 6, label: "Pace", val: "91" },
                    { x: 180, y: 58, label: "Shooting", val: "84" },
                    { x: 180, y: 138, label: "Passing", val: "87" },
                    { x: 110, y: 174, label: "Dribbling", val: "82" },
                    { x: 38, y: 138, label: "Physical", val: "79" },
                    { x: 38, y: 58, label: "Defense", val: "34" },
                  ].map((attr) => (
                    <text key={attr.label} x={attr.x} y={attr.y} fontSize="9" fill="#8B949E" textAnchor={attr.x < 60 ? "end" : attr.x > 160 ? "start" : "middle"}>{attr.label} {attr.val}</text>
                  ))}
                </svg>
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {[
                  { label: "Pace", value: "91", color: "bg-emerald-400" },
                  { label: "Shooting", value: "84", color: "bg-emerald-400" },
                  { label: "Passing", value: "87", color: "bg-emerald-400" },
                  { label: "Dribbling", value: "82", color: "bg-emerald-400" },
                  { label: "Physical", value: "79", color: "bg-emerald-400" },
                  { label: "Defense", value: "34", color: "bg-red-400" },
                ].map((attr) => (
                  <div key={attr.label} className="flex items-center gap-1.5 text-[11px] text-mutedtx">
                    <span className={`w-2 h-2 rounded-full ${attr.color} inline-block`} />
                    {attr.label} {attr.value}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Heatmap + Attacking Stats + Team Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Heatmap */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Pitch Heatmap</CardTitle>
              <span className="text-[11px] text-mutedtx">vs FC Barcelona</span>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="mx-auto max-w-[200px]">
                <svg viewBox="0 0 240 320" width="100%">
                  <rect x="5" y="5" width="230" height="310" rx="4" fill="none" stroke="#30363D" strokeWidth="1.5" />
                  <line x1="5" y1="160" x2="235" y2="160" stroke="#30363D" strokeWidth="1" />
                  <circle cx="120" cy="160" r="28" fill="none" stroke="#30363D" strokeWidth="1" />
                  <circle cx="120" cy="160" r="2" fill="#30363D" />
                  <rect x="5" y="100" width="55" height="120" fill="none" stroke="#30363D" strokeWidth="1" />
                  <rect x="180" y="100" width="55" height="120" fill="none" stroke="#30363D" strokeWidth="1" />
                  <ellipse cx="170" cy="80" rx="40" ry="30" fill="rgba(0,208,132,.55)" />
                  <ellipse cx="140" cy="130" rx="35" ry="25" fill="rgba(0,208,132,.4)" />
                  <ellipse cx="180" cy="50" rx="25" ry="18" fill="rgba(0,208,132,.35)" />
                  <ellipse cx="120" cy="160" rx="20" ry="15" fill="rgba(0,208,132,.25)" />
                  <ellipse cx="80" cy="200" rx="18" ry="14" fill="rgba(88,166,255,.2)" />
                  <ellipse cx="60" cy="240" rx="15" ry="12" fill="rgba(88,166,255,.15)" />
                </svg>
              </div>
              <div className="flex items-center gap-2 mt-3 text-[11px] text-mutedtx">
                <span className="w-3 h-2 rounded bg-emerald-400 opacity-70 inline-block" />
                High activity
                <span className="w-3 h-2 rounded bg-blue-400 opacity-50 inline-block ml-1.5" />
                Medium
              </div>
              <div className="mt-2.5 text-xs text-mutedtx">
                Primary zone: <strong className="text-primarytx">Right half-space &amp; final third</strong>
              </div>
            </CardContent>
          </Card>

          {/* Attacking Stats */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Attacking Stats</CardTitle>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="grid grid-cols-2 gap-2.5 mb-3.5">
                {[
                  { value: "4.2", label: "Shots / 90", color: "" },
                  { value: "58%", label: "Shot Accuracy", color: "text-emerald-400" },
                  { value: "1.8", label: "xG / 90", color: "" },
                  { value: "2.1", label: "xA / 90", color: "text-blue-400" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 rounded-lg bg-secondarybg border border-borderc/50">
                    <div className={`text-xl font-bold ${stat.color || "text-primarytx"}`}>{stat.value}</div>
                    <div className="text-[11px] text-mutedtx mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
              {[
                { label: "Goals from Inside Box", value: "9", pct: 75 },
                { label: "Goals from Outside Box", value: "3", pct: 25 },
                { label: "Headed Goals", value: "1", pct: 10 },
                { label: "Big Chances Created", value: "8", pct: 65 },
                { label: "Successful Dribbles / 90", value: "3.1", pct: 70 },
              ].map((row) => (
                <div key={row.label} className="mb-3 last:mb-0">
                  <div className="flex justify-between text-xs text-mutedtx mb-1">
                    <span>{row.label}</span>
                    <span className="font-bold text-primarytx">{row.value}</span>
                  </div>
                  <div className="h-[6px] rounded-full bg-borderc overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-400" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* vs Team Average */}
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">vs Team Average</CardTitle>
              <span className="text-xs text-emerald-400 cursor-pointer">AM Position</span>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="flex gap-3.5 mb-3.5 text-[11px] text-mutedtx">
                <span className="flex items-center gap-1"><span className="w-2.5 h-[3px] rounded bg-emerald-400 inline-block" />You</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-[3px] rounded bg-mutedtx inline-block" />Team Avg</span>
              </div>
              {[
                { label: "Goals / 90", you: "0.43", youPct: 78, avg: "0.22", avgPct: 42 },
                { label: "Key Passes / 90", you: "3.4", youPct: 85, avg: "2.1", avgPct: 55 },
                { label: "Pass Accuracy", you: "87%", youPct: 87, avg: "81%", avgPct: 81 },
                { label: "Distance / Match", you: "10.8", youPct: 72, avg: "11.2", avgPct: 76 },
              ].map((row) => (
                <div key={row.label} className="mb-4 last:mb-0">
                  <div className="text-[11px] text-mutedtx mb-1.5">{row.label}</div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <div className="flex-1 h-[7px] rounded-full bg-borderc overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-400" style={{ width: `${row.youPct}%` }} />
                    </div>
                    <span className="text-xs font-bold text-emerald-400 w-10 text-right">{row.you}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 h-[7px] rounded-full bg-borderc overflow-hidden">
                      <div className="h-full rounded-full bg-mutedtx" style={{ width: `${row.avgPct}%` }} />
                    </div>
                    <span className="text-xs font-bold text-mutedtx w-10 text-right">{row.avg}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Goals by Month + Assists by Month */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Goals by Month</CardTitle>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="flex items-end gap-2.5 h-[110px] px-1">
                {[
                  { month: "Aug", val: 3, pct: 35 },
                  { month: "Sep", val: 4, pct: 45 },
                  { month: "Oct", val: 3, pct: 40 },
                  { month: "Nov", val: 5, pct: 55 },
                  { month: "Dec", val: 4, pct: 50 },
                  { month: "Jan", val: 6, pct: 65 },
                  { month: "Feb", val: 3, pct: 38 },
                ].map((d) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full rounded-t-md bg-blue-400" style={{ height: `${d.pct}%`, minHeight: 4 }} />
                    <div className="text-[10px] text-mutedtx">{d.val}</div>
                    <div className="text-[10px] text-mutedtx">{d.month}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 text-xs mt-3.5">
                <div><span className="text-mutedtx">Total Goals:</span> <strong className="text-emerald-400">28</strong></div>
                <div><span className="text-mutedtx">Best Month:</span> <strong className="text-primarytx">Jan (6)</strong></div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-cardbg border-borderc">
            <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
              <CardTitle className="text-sm font-semibold text-primarytx">Assists by Month</CardTitle>
            </CardHeader>
            <CardContent className="p-[18px]">
              <div className="flex items-end gap-2.5 h-[110px] px-1">
                {[
                  { month: "Aug", val: 2, pct: 30 },
                  { month: "Sep", val: 3, pct: 40 },
                  { month: "Oct", val: 4, pct: 55 },
                  { month: "Nov", val: 3, pct: 40 },
                  { month: "Dec", val: 5, pct: 65 },
                  { month: "Jan", val: 4, pct: 50 },
                  { month: "Feb", val: 2, pct: 25 },
                ].map((d) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full rounded-t-md bg-purple-400" style={{ height: `${d.pct}%`, minHeight: 4 }} />
                    <div className="text-[10px] text-mutedtx">{d.val}</div>
                    <div className="text-[10px] text-mutedtx">{d.month}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 text-xs mt-3.5">
                <div><span className="text-mutedtx">Total Assists:</span> <strong className="text-purple-400">23</strong></div>
                <div><span className="text-mutedtx">Best Month:</span> <strong className="text-primarytx">Dec (5)</strong></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Match Log Table */}
        <Card className="bg-cardbg border-borderc">
          <CardHeader className="flex flex-row items-center justify-between px-[18px] py-[12px_16px] border-b border-borderc">
            <CardTitle className="text-sm font-semibold text-primarytx">Match Log</CardTitle>
            <select className="bg-secondarybg border border-borderc rounded-lg px-2.5 py-1.5 text-xs text-mutedtx outline-none cursor-pointer">
              <option>All Competitions</option>
              <option>La Liga</option>
              <option>Copa del Rey</option>
              <option>Champions League</option>
            </select>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] text-mutedtx font-semibold uppercase tracking-wide">
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Date</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Opponent</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Result</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Min</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Goals</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Assists</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Pass Acc.</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Distance</th>
                  <th className="text-left py-2.5 px-3 border-b border-borderc">Rating</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: "Feb 8", opp: "FC Barcelona", result: "W 3–1", cls: "text-emerald-400", min: "90", g: "2", a: "1", pa: "94%", dist: "11.2 km", rat: "9.1", ratCls: "bg-emerald-500/15 text-emerald-400" },
                  { date: "Feb 1", opp: "Atletico Madrid", result: "W 2–0", cls: "text-emerald-400", min: "90", g: "1", a: "0", pa: "88%", dist: "10.8 km", rat: "8.8", ratCls: "bg-emerald-500/15 text-emerald-400" },
                  { date: "Jan 25", opp: "Valencia CF", result: "D 1–1", cls: "text-yellow-400", min: "78", g: "1", a: "1", pa: "82%", dist: "9.4 km", rat: "8.2", ratCls: "bg-blue-500/15 text-blue-400" },
                  { date: "Jan 18", opp: "Sevilla FC", result: "W 4–2", cls: "text-emerald-400", min: "90", g: "2", a: "2", pa: "91%", dist: "11.6 km", rat: "9.4", ratCls: "bg-emerald-500/15 text-emerald-400" },
                  { date: "Jan 11", opp: "Real Sociedad", result: "L 0–1", cls: "text-red-400", min: "90", g: "0", a: "0", pa: "76%", dist: "10.1 km", rat: "7.5", ratCls: "bg-yellow-500/15 text-yellow-400" },
                  { date: "Jan 4", opp: "Villarreal", result: "W 3–0", cls: "text-emerald-400", min: "87", g: "1", a: "2", pa: "89%", dist: "10.5 km", rat: "8.9", ratCls: "bg-emerald-500/15 text-emerald-400" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-secondarybg transition-colors">
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.date}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.opp}</td>
                    <td className={`py-3 px-3 text-sm font-bold border-b border-borderc/50 ${row.cls}`}>{row.result}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.min}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.g}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.a}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.pa}</td>
                    <td className="py-3 px-3 text-sm text-primarytx border-b border-borderc/50">{row.dist}</td>
                    <td className="py-3 px-3 border-b border-borderc/50"><span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${row.ratCls}`}>{row.rat}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>
    </div>
  );
}
