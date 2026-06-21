"use client";

import { useState } from "react";
import { Search, TrendingUp, Activity, Zap, Gauge } from "lucide-react";
import { useFitnessAnalytics, usePlayerLoadVsCapacityTimeline } from "@/features/fitness/hooks";
import { PositionLabel } from "@/app/types/medicalTypes";

const riskColor = (ratio: number): { color: string; label: string; bg: string } => {
  if (ratio <= 0.8) return { color: "text-success", label: "Low Risk", bg: "bg-success/20" };
  if (ratio <= 1.3) return { color: "text-warning", label: "Moderate Risk", bg: "bg-warning/20" };
  return { color: "text-danger", label: "High Risk", bg: "bg-danger/20" };
};

export default function LoadMonitoringPage() {
  const [search, setSearch] = useState("");
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>("");

  const { data: analytics } = useFitnessAnalytics({ SearchName: search || undefined });
  const { data: loadTimeline } = usePlayerLoadVsCapacityTimeline(selectedPlayerId);

  const players = analytics?.players ?? [];
  const latestLoad = loadTimeline?.[loadTimeline.length - 1];
  const player = players.find((p) => p.playerId === selectedPlayerId);

  return (
    <div className="space-y-6">
      <header>
        <h1>Load Monitoring</h1>
        <p>Track player load, capacity, and acute:chronic ratio</p>
      </header>

      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            placeholder="Search players..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {!selectedPlayerId ? (
        <div className="grid grid-cols-12 gap-4">
          {players.map((p) => {
            const risk = p.footageLoadToCapacityRatio != null ? riskColor(p.footageLoadToCapacityRatio) : null;
            return (
              <button key={p.playerId} onClick={() => setSelectedPlayerId(p.playerId)}
                className="col-span-6 md:col-span-4 lg:col-span-3 card card-hover text-left space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                    {p.playerName?.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{p.playerName}</p>
                    <p className="text-xs text-muted-foreground">{PositionLabel[p.currentMainPosition] ?? "—"}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">AC Ratio</span>
                  <span className={`text-sm font-bold ${risk?.color ?? "text-muted-foreground"}`}>
                    {p.footageLoadToCapacityRatio?.toFixed(2) ?? "—"}
                  </span>
                </div>
                <span className={`badge ${p.footageStatus === "High" ? "badge-danger" : p.footageStatus === "Elevated" ? "badge-warning" : "badge-success"}`}>
                  {p.footageStatus}
                </span>
              </button>
            );
          })}
          {players.length === 0 && (
            <div className="col-span-full card text-center py-12">
              <p className="text-muted-foreground">No players found</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="card-glass p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                {player?.playerName?.split(" ").map(n => n[0]).join("").slice(0, 2) ?? "?"}
              </div>
              <div>
                <p className="font-semibold text-lg">{player?.playerName}</p>
                <p className="text-sm text-muted-foreground">{player ? `${PositionLabel[player.currentMainPosition] ?? "—"} · #${player.playerNumber}` : ""}</p>
              </div>
            </div>
            <button onClick={() => setSelectedPlayerId("")} className="btn-secondary text-sm">Back to Squad</button>
          </div>

          {latestLoad ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card-glass p-4 text-center">
                  <Activity className="h-5 w-5 text-emerald-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{latestLoad.acuteLoad.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">Acute Load</p>
                </div>
                <div className="card-glass p-4 text-center">
                  <Gauge className="h-5 w-5 text-blue-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{latestLoad.chronicLoad.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">Chronic Load</p>
                </div>
                <div className="card-glass p-4 text-center">
                  <TrendingUp className="h-5 w-5 text-purple-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{latestLoad.acuteChronicRatio.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">AC Ratio</p>
                </div>
                <div className="card-glass p-4 text-center">
                  <Zap className="h-5 w-5 text-yellow-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{latestLoad.acuteLoad.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">Acute Load</p>
                </div>
              </div>

              <div className={`card-glass p-4 text-center ${riskColor(latestLoad.acuteChronicRatio).bg}`}>
                <span className={`text-lg font-bold ${riskColor(latestLoad.acuteChronicRatio).color}`}>
                  {riskColor(latestLoad.acuteChronicRatio).label} — AC Ratio: {latestLoad.acuteChronicRatio.toFixed(2)}
                </span>
                <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full bg-current"
                    style={{ width: `${Math.min(latestLoad.acuteChronicRatio / 2 * 100, 100)}%` }} />
                </div>
              </div>

              <div className="card space-y-3">
                <header><h4>Load vs Capacity Timeline</h4></header>
                <hr />
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-muted-foreground border-b border-white/10">
                        <th className="text-left p-2">Date</th>
                        <th className="text-right p-2">Player Load</th>
                        <th className="text-right p-2">Capacity</th>
                        <th className="text-right p-2">Acute</th>
                        <th className="text-right p-2">Chronic</th>
                        <th className="text-right p-2">AC Ratio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loadTimeline.map((point, i) => {
                        const risk = riskColor(point.acuteChronicRatio);
                        return (
                          <tr key={i} className="border-b border-white/5">
                            <td className="p-2">{new Date(point.date).toLocaleDateString()}</td>
                            <td className="p-2 text-right">{point.acuteLoad.toFixed(1)}</td>
                            <td className="p-2 text-right">{point.chronicLoad.toFixed(1)}</td>
                            <td className="p-2 text-right">{point.acuteLoad.toFixed(1)}</td>
                            <td className="p-2 text-right">{point.chronicLoad.toFixed(1)}</td>
                            <td className={`p-2 text-right font-bold ${risk.color}`}>{point.acuteChronicRatio.toFixed(2)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="card text-center py-12">
              <p className="text-muted-foreground">No load data available for this player</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
