"use client";

import type { MatchContext } from "@/app/types/mpaTypes";

interface MatchHeaderProps {
  context: MatchContext;
  formation: string | null;
}

function getResultColor(home: number, away: number, isHome: boolean): string {
  const diff = home - away;
  if (diff > 0) return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  if (diff < 0) return "bg-red-500/15 text-red-400 border-red-500/30";
  return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";
}

function getResultLabel(home: number, away: number): string {
  const diff = home - away;
  if (diff > 0) return "WIN";
  if (diff < 0) return "LOSS";
  return "DRAW";
}

export default function MatchHeader({ context, formation }: MatchHeaderProps) {
  const isHome = true;
  const teamScore = isHome ? context.home_score : context.away_score;
  const oppScore = isHome ? context.away_score : context.home_score;
  const resultColor = getResultColor(context.home_score, context.away_score, isHome);
  const resultLabel = getResultLabel(context.home_score, context.away_score);

  return (
    <div className="bg-gradient-to-r from-emerald-950/40 via-blue-950/20 to-purple-950/30 border border-borderc rounded-xl overflow-hidden">
      <div className="p-6 md:p-8">
        {/* Top row: comp + date */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-mutedtx">La Liga</span>
            <span className="w-1 h-1 rounded-full bg-mutedtx" />
            <span className="text-[11px] text-mutedtx">Matchday {context.match_week}</span>
            <span className="w-1 h-1 rounded-full bg-mutedtx" />
            <span className="text-[11px] text-mutedtx">{context.match_date}</span>
          </div>
          <div className="flex items-center gap-2">
            {formation && (
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/20 font-bold">
                {formation}
              </span>
            )}
            <span className={`text-[11px] px-3 py-1 rounded-full font-bold border ${resultColor}`}>
              {resultLabel}
            </span>
          </div>
        </div>

        {/* Scoreboard */}
        <div className="flex items-center justify-center gap-6 md:gap-12 py-4">
          {/* Home Team */}
          <div className="text-center flex-1">
            <div className="text-xs text-mutedtx uppercase tracking-wider mb-1.5 font-semibold">Home</div>
            <div className="text-lg md:text-xl font-bold text-primarytx">{context.home_team}</div>
          </div>

          {/* Score */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="text-5xl md:text-7xl font-black text-primarytx tracking-tight">{context.home_score}</div>
            <div className="text-xl md:text-2xl font-bold text-mutedtx">—</div>
            <div className="text-5xl md:text-7xl font-black text-primarytx tracking-tight">{context.away_score}</div>
          </div>

          {/* Away Team */}
          <div className="text-center flex-1">
            <div className="text-xs text-mutedtx uppercase tracking-wider mb-1.5 font-semibold">Away</div>
            <div className="text-lg md:text-xl font-bold text-primarytx">{context.away_team}</div>
          </div>
        </div>

        {/* Quick facts row */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-5 pt-4 border-t border-borderc/50">
          <div className="text-center">
            <div className="text-[11px] text-mutedtx">Formation</div>
            <div className="text-sm font-bold text-primarytx">{formation || "—"}</div>
          </div>
          <div className="text-center">
            <div className="text-[11px] text-mutedtx">Opponent</div>
            <div className="text-sm font-bold text-primarytx">{isHome ? context.away_team : context.home_team}</div>
          </div>
          <div className="text-center">
            <div className="text-[11px] text-mutedtx">Match Week</div>
            <div className="text-sm font-bold text-primarytx">{context.match_week}</div>
          </div>
          <div className="text-center">
            <div className="text-[11px] text-mutedtx">Date</div>
            <div className="text-sm font-bold text-primarytx">{context.match_date}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
