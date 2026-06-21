"use client";

interface MatchInfo {
  home_team: string;
  away_team: string;
  home_score: number;
  away_score: number;
}

interface ExecutiveOverviewProps {
  teamName: string;
  opponent: string;
  homeScore: number;
  awayScore: number;
  matchWeek: number;
  squadAvg: number;
  totalMatches: number;
  recentMatches: MatchInfo[];
  topScorer: string;
  topScorerGoals: number;
}

function matchResult(home: string, team: string, homeScore: number, awayScore: number): "W" | "D" | "L" {
  if (homeScore === awayScore) return "D";
  const homeWon = homeScore > awayScore;
  return (homeWon && home === team) || (!homeWon && home !== team) ? "W" : "L";
}

export default function ExecutiveOverview({
  teamName,
  opponent,
  homeScore,
  awayScore,
  matchWeek,
  squadAvg,
  totalMatches,
  recentMatches,
  topScorer,
  topScorerGoals,
}: ExecutiveOverviewProps) {
  const result = matchResult(teamName, teamName, homeScore, awayScore);
  const lastFive = recentMatches.slice(-5);

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        {/* Left: Match Context */}
        <div className="flex-1">
          <div className="text-[11px] text-mutedtx font-semibold uppercase tracking-wider mb-1">
            Latest Result · Week {matchWeek}
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-lg font-bold text-primarytx">{teamName}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-3xl font-black ${
                result === "W" ? "text-emerald-400" : result === "D" ? "text-yellow-400" : "text-red-400"
              }`}>
                {homeScore}
              </span>
              <span className="text-lg text-mutedtx font-bold">-</span>
              <span className={`text-3xl font-black ${
                result === "W" ? "text-red-400" : result === "D" ? "text-yellow-400" : "text-emerald-400"
              }`}>
                {awayScore}
              </span>
            </div>
            <div>
              <div className="text-lg font-bold text-primarytx">{opponent}</div>
            </div>
          </div>
        </div>

        {/* Center: Form Streak */}
        <div className="flex items-center gap-2">
          {lastFive.map((m, i) => {
            const r = matchResult(m.home_team, teamName, m.home_score, m.away_score);
            return (
              <span
                key={i}
                className={`w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold ${
                  r === "W" ? "bg-emerald-500/15 text-emerald-400" :
                  r === "D" ? "bg-yellow-500/15 text-yellow-400" :
                  "bg-red-500/15 text-red-400"
                }`}
              >
                {r}
              </span>
            );
          })}
        </div>

        {/* Right: Key Metrics */}
        <div className="flex gap-6">
          <div className="text-right">
            <div className="text-[11px] text-mutedtx">Squad Avg</div>
            <div className="text-xl font-extrabold text-primarytx">{squadAvg.toFixed(1)}</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-mutedtx">Matches</div>
            <div className="text-xl font-extrabold text-primarytx">{totalMatches}</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-mutedtx">Top Scorer</div>
            <div className="text-sm font-bold text-primarytx">{topScorer}</div>
            <div className="text-[11px] text-emerald-400 font-semibold">{topScorerGoals} goals</div>
          </div>
        </div>
      </div>
    </div>
  );
}
