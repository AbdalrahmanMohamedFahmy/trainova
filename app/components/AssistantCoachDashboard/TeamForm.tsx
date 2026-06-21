"use client";

interface MatchInfo {
  home_team: string;
  away_team: string;
  home_score: number;
  away_score: number;
}

interface TeamFormProps {
  teamName: string;
  matches: MatchInfo[];
}

function matchResult(home: string, team: string, homeScore: number, awayScore: number): "W" | "D" | "L" {
  if (homeScore === awayScore) return "D";
  const homeWon = homeScore > awayScore;
  return (homeWon && home === team) || (!homeWon && home !== team) ? "W" : "L";
}

export default function TeamForm({ teamName, matches }: TeamFormProps) {
  const results = matches.map((m) => matchResult(m.home_team, teamName, m.home_score, m.away_score));
  const wins = results.filter((r) => r === "W").length;
  const draws = results.filter((r) => r === "D").length;
  const losses = results.filter((r) => r === "L").length;

  const lastFive = results.slice(-5);
  const streakLabel =
    lastFive.every((r) => r === "W") ? "🔥 Red hot streak" :
    lastFive.filter((r) => r === "W").length >= 3 ? "📈 Strong recent form" :
    lastFive.filter((r) => r === "L").length >= 3 ? "📉 Needs improvement" :
    "➡️ Mixed form";

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Form Summary</div>
      <div className="flex items-center gap-2 mb-4">
        {results.slice(-5).map((r, i) => (
          <span
            key={i}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${
              r === "W" ? "bg-emerald-500/15 text-emerald-400" :
              r === "D" ? "bg-yellow-500/15 text-yellow-400" :
              "bg-red-500/15 text-red-400"
            }`}
          >
            {r}
          </span>
        ))}
      </div>
      <div className="text-xs text-primarytx font-medium">{streakLabel}</div>
      <div className="flex gap-4 mt-3 text-xs">
        <span className="text-emerald-400 font-bold">{wins}W</span>
        <span className="text-yellow-400 font-bold">{draws}D</span>
        <span className="text-red-400 font-bold">{losses}L</span>
      </div>
    </div>
  );
}
