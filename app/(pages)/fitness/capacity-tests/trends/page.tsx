"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useFitnessAnalytics, useCapacityOverTime } from "@/features/fitness/hooks";

const METRICS = [
  { key: "VO2Max", label: "VO₂ Max", unit: "ml/kg/min", color: "text-emerald-400" },
  { key: "Sprint10m", label: "Sprint 10m", unit: "s", color: "text-blue-400" },
  { key: "Sprint30m", label: "Sprint 30m", unit: "s", color: "text-purple-400" },
  { key: "CMJ", label: "CMJ", unit: "cm", color: "text-yellow-400" },
  { key: "RSI", label: "RSI", color: "text-red-400" },
];

export default function CapacityTrends() {
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>("");
  const [selectedMetric, setSelectedMetric] = useState(METRICS[0].key);

  const { data: analytics } = useFitnessAnalytics();
  const { data: trendData } = useCapacityOverTime(selectedPlayerId);

  const players = analytics?.players ?? [];
  const player = players.find((p) => p.playerId === selectedPlayerId);
  const filteredTrend = trendData?.filter((p) => p.metric === selectedMetric) ?? [];

  const maxVal = Math.max(...filteredTrend.map((p) => p.value), 1);
  const minVal = Math.min(...filteredTrend.map((p) => p.value), 0);
  const range = maxVal - minVal || 1;

  return (
    <div className="space-y-6">
      <header className="flex items-center gap-4">
        <Link href="/fitness/capacity-tests" className="p-2 rounded-xl hover:bg-white/10 transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1>Capacity Trends</h1>
          <p className="text-muted-foreground">Track physical capacity metrics over time</p>
        </div>
      </header>

      <div className="flex gap-4 flex-wrap">
        <select className="bg-white/10 text-white px-4 py-2 rounded-xl outline-none text-sm flex-1 max-w-xs"
          value={selectedPlayerId} onChange={(e) => setSelectedPlayerId(e.target.value)}>
          <option value="">Select a player...</option>
          {players.map((p) => (
            <option key={p.playerId} value={p.playerId}>{p.playerName}</option>
          ))}
        </select>
      </div>

      {!selectedPlayerId ? (
        <div className="card text-center py-12">
          <p className="text-muted-foreground">Select a player to view trends</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {METRICS.map((m) => (
              <button key={m.key} onClick={() => setSelectedMetric(m.key)}
                className={selectedMetric === m.key ? "badge badge-success" : "badge badge-secondary"}>
                {m.label}
              </button>
            ))}
          </div>

          {player && (
            <div className="card-glass p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                {player.playerName?.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <p className="font-semibold">{player.playerName}</p>
                <p className="text-xs text-muted-foreground">{selectedMetric} trend</p>
              </div>
            </div>
          )}

          <div className="card space-y-4">
            <header><h4>{METRICS.find((m) => m.key === selectedMetric)?.label} Over Time</h4></header>
            <hr />

            {filteredTrend.length === 0 ? (
              <p className="text-muted-foreground">No trend data available for this metric</p>
            ) : (
              <>
                <div className="relative h-64">
                  <svg className="w-full h-full" viewBox={`0 0 ${filteredTrend.length * 60 + 80} 200`} preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D084" stopOpacity=".3" />
                        <stop offset="100%" stopColor="#00D084" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <polyline fill="none" stroke="#00D084" strokeWidth="2"
                      points={filteredTrend.map((pt, j) => `${40 + j * 60},${180 - ((pt.value - minVal) / range) * 150}`).join(" ")} />
                    {filteredTrend.map((p, i) => {
                      const x = 40 + (i * 60);
                      const y = 180 - ((p.value - minVal) / range) * 150;
                      return <circle key={i} cx={x} cy={y} r="4" fill="#00D084" />;
                    })}
                    <text x="5" y="30" fontSize="10" fill="#484F58">{maxVal.toFixed(1)}</text>
                    <text x="5" y="185" fontSize="10" fill="#484F58">{minVal.toFixed(1)}</text>
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground px-2">
                  {filteredTrend.map((p, i) => (
                    <span key={i}>{new Date(p.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="card space-y-3">
            <header><h4>All Metrics — Latest Values</h4></header>
            <hr />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {METRICS.map((m) => {
                const latest = trendData?.filter((p) => p.metric === m.key).slice(-1)[0];
                return (
                  <div key={m.key} className="card-glass p-3 text-center">
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                    <p className={`text-lg font-bold ${m.color}`}>{latest ? latest.value.toFixed(1) : "—"}</p>
                    <p className="text-[10px] text-muted-foreground">{m.unit ?? ""}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
