"use client";

import { useRouter } from "next/navigation";
import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface AttentionCenterProps {
  players: PlayerAnalysis[];
  fatigueConcerns: string[];
}

export default function AttentionCenter({ players, fatigueConcerns }: AttentionCenterProps) {
  const router = useRouter();

  const declining = players.filter((p) => p.performance_trend === "Declining").sort((a, b) => a.trend_value - b.trend_value);
  const belowBaseline = players.filter((p) => p.overall_score < 6);
  const lowFitness = players.filter((p) => p.overall_score < 6.5 && p.performance_trend === "Declining");

  const items: { icon: string; title: string; desc: string; severity: string; action?: () => void }[] = [];

  if (declining.length > 0) {
    items.push({
      icon: "⚠️",
      title: `${declining.length} Player${declining.length > 1 ? "s" : ""} Performance Dropping`,
      desc: declining.slice(0, 3).map((p) => p.player_name).join(", ") + (declining.length > 3 ? ` +${declining.length - 3} more` : ""),
      severity: "high",
      action: () => router.push("/assistant-coach/players"),
    });
  }

  if (fatigueConcerns.length > 0) {
    items.push({
      icon: "🔄",
      title: `${fatigueConcerns.length} Player${fatigueConcerns.length > 1 ? "s" : ""} — Fitness Monitoring Required`,
      desc: fatigueConcerns.slice(0, 3).join(", ") + (fatigueConcerns.length > 3 ? ` +${fatigueConcerns.length - 3} more` : ""),
      severity: "high",
    });
  }

  if (belowBaseline.length > 0) {
    items.push({
      icon: "📉",
      title: `${belowBaseline.length} Player${belowBaseline.length > 1 ? "s" : ""} Below Baseline`,
      desc: `Rating below 6.0 — ${belowBaseline.slice(0, 2).map((p) => p.player_name).join(", ")}`,
      severity: "medium",
    });
  }

  if (lowFitness.length > 0) {
    items.push({
      icon: "🏥",
      title: `${lowFitness.length} Player${lowFitness.length > 1 ? "s" : ""} — Injury Recovery Ongoing`,
      desc: lowFitness.slice(0, 2).map((p) => p.player_name).join(", "),
      severity: "medium",
    });
  }

  if (items.length === 0) {
    items.push({
      icon: "✅",
      title: "All Clear",
      desc: "No players currently requiring immediate attention",
      severity: "low",
    });
  }

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Players Requiring Attention</div>
      <div className="space-y-2.5">
        {items.map((item, i) => (
          <div
            key={i}
            onClick={item.action}
            className={`p-3.5 rounded-lg cursor-pointer transition-colors ${
              item.severity === "high" ? "bg-red-500/5 border border-red-500/15 hover:bg-red-500/10" :
              item.severity === "medium" ? "bg-yellow-500/5 border border-yellow-500/15 hover:bg-yellow-500/10" :
              "bg-emerald-500/5 border border-emerald-500/15"
            }`}
          >
            <div className="flex items-start gap-2.5">
              <span className="text-base shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <div className="text-sm font-semibold text-primarytx">{item.title}</div>
                <div className="text-xs text-mutedtx mt-0.5">{item.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
