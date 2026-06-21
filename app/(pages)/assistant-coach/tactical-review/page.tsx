"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSquadScores, getPlayerTacticalBoard } from "@/app/utils/mpaAPI/mpa";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState, EmptyState } from "@/app/components/AssistantCoach";
import {
  MatchHeader,
  TacticalSummary,
  TeamTacticalKPIs,
  FormationPitch,
  PassNetwork,
  HeatmapAnalysis,
  PerformanceRanking,
  PlayerComparisonCards,
  TacticalInsights,
  CoachReport,
} from "@/app/components/TacticalReview";

const DEFAULT_MATCH_ID = 267506;

function SectionTitle({ number, title, description }: { number: string; title: string; description?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
        <span className="text-xs font-bold text-emerald-400">{number}</span>
      </div>
      <div>
        <h2 className="text-base font-bold text-primarytx">{title}</h2>
        {description && <p className="text-xs text-mutedtx mt-0.5">{description}</p>}
      </div>
    </div>
  );
}

export default function TacticalReview() {
  const [matchId, setMatchId] = useState(DEFAULT_MATCH_ID);

  const squadQuery = useQuery({
    queryKey: ["squad-scores", matchId],
    queryFn: () => getSquadScores(matchId),
    enabled: !!matchId,
  });

  const boardQuery = useQuery({
    queryKey: ["player-tactical-board", matchId],
    queryFn: () => getPlayerTacticalBoard(matchId),
    enabled: !!matchId,
  });

  const isLoading = squadQuery.isLoading || boardQuery.isLoading;
  const isError = squadQuery.isError || boardQuery.isError;

  const matchContext = squadQuery.data?.match_context;
  const availableMatches = squadQuery.data?.available_matches ?? [];
  const formation = boardQuery.data?.formation ?? (matchContext ? "4-3-3" : null);

  const playerRankingSection = useMemo(() => {
    if (!squadQuery.data?.players) return null;
    return (
      <section>
        <SectionTitle number="07" title="Player Performance Ranking" description="Sorted by overall score" />
        <PerformanceRanking players={squadQuery.data.players} />
      </section>
    );
  }, [squadQuery.data?.players]);

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-[1400px] mx-auto px-4 md:px-6 py-6">
        <Skeleton className="h-48 w-full rounded-xl" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load tactical data"
        message={squadQuery.error?.message || boardQuery.error?.message}
        onRetry={() => { squadQuery.refetch(); boardQuery.refetch(); }}
      />
    );
  }

  if (!squadQuery.data) {
    return <EmptyState title="No match data" description="Select a match to view tactical analysis." />;
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start">
        <div>
          <h1 className="text-2xl font-bold text-primarytx">Tactical Review</h1>
          <p className="text-sm text-mutedtx mt-1">Comprehensive match analysis &amp; tactical intelligence</p>
        </div>
        <Select value={matchId.toString()} onValueChange={(v) => setMatchId(Number(v))}>
          <SelectTrigger className="w-full md:max-w-52">
            <SelectValue placeholder="Select Match" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px] overflow-y-auto">
            {availableMatches.map((match) => (
              <SelectItem key={match.match_id} value={match.match_id.toString()}>
                {match.home_team} vs {match.away_team}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Section 1 — Match Header */}
      <section>
        <SectionTitle number="01" title="Match Overview" description="Competition round, result, and context" />
        {matchContext && <MatchHeader context={matchContext} formation={formation} />}
      </section>

      {/* Section 2 — Executive Tactical Summary */}
      <section>
        <SectionTitle number="02" title="Executive Tactical Summary" description="Key tactical insights from the match" />
        <TacticalSummary data={squadQuery.data} />
      </section>

      {/* Section 3 — Team Tactical KPIs */}
      <section>
        <SectionTitle number="03" title="Team Tactical KPIs" description="Performance metrics overview" />
        <TeamTacticalKPIs stats={squadQuery.data.team_stats} />
      </section>

      {/* Section 4 — Formation View */}
      <section>
        <SectionTitle number="04" title="Formation & Lineup" description="Player positions with live ratings" />
        {boardQuery.data ? (
          <FormationPitch board={boardQuery.data} players={squadQuery.data.players} />
        ) : (
          <Card className="bg-cardbg border-borderc">
            <CardContent className="flex items-center justify-center h-48 text-sm text-mutedtx">
              Formation data not available for this match
            </CardContent>
          </Card>
        )}
      </section>

      {/* Section 5 — Pass Network Analysis */}
      <section>
        <SectionTitle number="05" title="Pass Network Analysis" description="Connection map with tactical insights" />
        {boardQuery.data && boardQuery.data.pass_network.length > 0 ? (
          <PassNetwork board={boardQuery.data} />
        ) : (
          <Card className="bg-cardbg border-borderc">
            <CardContent className="flex items-center justify-center h-32 text-sm text-mutedtx">
              Pass network data not available
            </CardContent>
          </Card>
        )}
      </section>

      {/* Section 6 — Heatmap Analysis */}
      <section>
        <SectionTitle number="06" title="Heatmap Analysis" description="Field occupation & zone intensity" />
        {boardQuery.data && boardQuery.data.heatmap_grid?.length > 0 ? (
          <HeatmapAnalysis board={boardQuery.data} stats={squadQuery.data.team_stats} />
        ) : (
          <Card className="bg-cardbg border-borderc">
            <CardContent className="flex items-center justify-center h-32 text-sm text-mutedtx">
              Heatmap data not available
            </CardContent>
          </Card>
        )}
      </section>

      {/* Section 7 — Player Performance Ranking */}
      {playerRankingSection}

      {/* Section 8 — Player Comparison Cards */}
      <section>
        <SectionTitle number="08" title="Best by Position" description="Top performer in each positional group" />
        <PlayerComparisonCards players={squadQuery.data.players} />
      </section>

      {/* Section 9 — Tactical Insights Engine */}
      <section>
        <SectionTitle number="09" title="Tactical Insights Engine" description="Automatically generated intelligence from match data" />
        <TacticalInsights data={squadQuery.data} />
      </section>

      {/* Section 10 — Coach Report */}
      <section>
        <SectionTitle number="10" title="Match Conclusions" description="Coaching report with action items" />
        <CoachReport data={squadQuery.data} />
      </section>
    </div>
  );
}
