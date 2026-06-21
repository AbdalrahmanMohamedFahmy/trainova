"use client";

import { useQuery } from "@tanstack/react-query";
import { getSquadScores, getSeasonTrends, getSquadPrediction } from "@/app/utils/mpaAPI/mpa";
import { LoadingState, ErrorState, EmptyState } from "@/app/components/AssistantCoach";
import {
  ExecutiveOverview,
  TeamForm,
  LastMatchSummary,
  SquadAvailability,
  TopPerformers,
  AttentionCenter,
  TeamPerformanceTrends,
  DashboardTacticalInsights,
  PositionPerformance,
  QuickActions,
  CoachPriorities,
} from "@/app/components/AssistantCoachDashboard";

const DEFAULT_MATCH_ID = 267506;

export default function AssistantCoachDashboard() {
  const matchId = DEFAULT_MATCH_ID;

  const squadQuery = useQuery({
    queryKey: ["squad-scores", matchId],
    queryFn: () => getSquadScores(matchId),
    enabled: !!matchId,
  });

  const trendsQuery = useQuery({
    queryKey: ["seasonTrends"],
    queryFn: getSeasonTrends,
  });

  const predictionQuery = useQuery({
    queryKey: ["squad-prediction"],
    queryFn: getSquadPrediction,
  });

  const isLoading = squadQuery.isLoading || trendsQuery.isLoading || predictionQuery.isLoading;
  const isError = squadQuery.isError || trendsQuery.isError || predictionQuery.isError;
  const errorMessage =
    squadQuery.error?.message ||
    trendsQuery.error?.message ||
    predictionQuery.error?.message ||
    "Failed to load dashboard data";

  const handleRetry = () => {
    squadQuery.refetch();
    trendsQuery.refetch();
    predictionQuery.refetch();
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <LoadingState count={5} variant="card" />
        <LoadingState count={3} variant="card" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState title="Dashboard Error" message={errorMessage} onRetry={handleRetry} />
    );
  }

  const squadData = squadQuery.data;
  const trendsData = trendsQuery.data;
  const predictionData = predictionQuery.data;

  if (!squadData) {
    return <EmptyState title="No squad data" description="No squad performance data available for this match." />;
  }

  const { match_context, team_stats, players, insights, available_matches } = squadData;
  const fatigueConcerns = predictionData?.fatigue_concerns ?? [];
  const recentMatches = available_matches ?? [];

  return (
    <div className="space-y-6">
      {/* Section 1: Executive Overview */}
      <ExecutiveOverview
        teamName={match_context.home_team}
        opponent={match_context.away_team}
        homeScore={match_context.home_score}
        awayScore={match_context.away_score}
        matchWeek={match_context.match_week}
        squadAvg={trendsData?.summary.squad_avg_score ?? insights.top_performer.score}
        totalMatches={trendsData?.summary.total_matches ?? 0}
        recentMatches={recentMatches}
        topScorer={insights.top_performer.player_name}
        topScorerGoals={Math.round(insights.top_performer.score)}
      />

      {/* Section 2: Quick Actions */}
      <QuickActions />

      {/* Two-column: Squad Availability + Team Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TeamForm
          teamName={match_context.home_team}
          matches={recentMatches}
        />
        <SquadAvailability
          totalPlayers={players.length}
          injuredCount={fatigueConcerns.length}
          improvingCount={predictionData?.improving_count ?? 0}
          decliningCount={predictionData?.declining_count ?? 0}
        />
        <TopPerformers players={players} />
      </div>

      {/* Section 5: Last Match Summary */}
      <LastMatchSummary matchContext={match_context} teamStats={team_stats} />

      {/* Two-column: Attention Center + Position Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttentionCenter players={players} fatigueConcerns={fatigueConcerns} />
        <PositionPerformance players={players} />
      </div>

      {/* Section 7: Team Performance Trends */}
      {trendsData && (
        <TeamPerformanceTrends trends={trendsData} squad={squadData} />
      )}

      {/* Section 8: Tactical Insights */}
      <DashboardTacticalInsights squad={squadData} fatigueConcerns={fatigueConcerns} />

      {/* Section 9: Coach Priorities */}
      <CoachPriorities players={players} fatigueConcerns={fatigueConcerns} />
    </div>
  );
}
