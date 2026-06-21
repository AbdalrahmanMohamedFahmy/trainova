"use client";

import { useRouter } from "next/navigation";
import type { PlayerAnalysis } from "@/app/types/mpaTypes";

interface CoachPrioritiesProps {
  players: PlayerAnalysis[];
  fatigueConcerns: string[];
}

export default function CoachPriorities({ players, fatigueConcerns }: CoachPrioritiesProps) {
  const router = useRouter();

  const declining = players.filter((p) => p.performance_trend === "Declining");
  const improving = players.filter((p) => p.performance_trend === "Improving");
  const belowSix = players.filter((p) => p.overall_score < 6);

  const priorities: { icon: string; text: string; action?: string; href?: string }[] = [];

  if (fatigueConcerns.length > 0) {
    priorities.push({
      icon: "🔄",
      text: `Review ${fatigueConcerns.length} player(s) flagged for fitness monitoring`,
      action: "Check Fitness Status",
      href: "/fitness",
    });
  }

  if (declining.length > 0) {
    priorities.push({
      icon: "📉",
      text: `Analyze ${declining.length} declining performer(s) — review training load and form`,
      action: "View Players",
      href: "/assistant-coach/players",
    });
  }

  if (belowSix.length > 0) {
    priorities.push({
      icon: "⚠️",
      text: `${belowSix.length} player(s) scored below 6.0 — consider positional or tactical review`,
      action: "Review Squad",
      href: "/assistant-coach/players",
    });
  }

  priorities.push({
    icon: "🎯",
    text: "Review last match tactical analysis for coaching insights",
    action: "Open Tactical Review",
    href: "/assistant-coach/tactical-review",
  });

  if (improving.length > 0) {
    priorities.push({
      icon: "📈",
      text: `${improving.length} player(s) on an upward trend — maintain current approach`,
    });
  }

  priorities.push({
    icon: "📋",
    text: "Update player fitness reports and training plans for upcoming matches",
    action: "Fitness Module",
    href: "/fitness",
  });

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Upcoming Priorities</div>
      <div className="space-y-2.5">
        {priorities.slice(0, 6).map((p, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondarybg border border-borderc/50"
          >
            <span className="text-base shrink-0 mt-0.5">{p.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-primarytx leading-relaxed">{p.text}</p>
              {p.href && (
                <button
                  onClick={() => router.push(p.href!)}
                  className="text-[11px] font-medium text-emerald-400 mt-1 hover:text-emerald-300 transition-colors"
                >
                  {p.action} →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
