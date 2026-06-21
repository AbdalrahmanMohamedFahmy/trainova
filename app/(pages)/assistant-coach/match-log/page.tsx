"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMatchLog, getSquadScores } from "@/app/utils/mpaAPI/mpa";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  ChartContainer, ChartTooltip, ChartTooltipContent
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, LoadingState, EmptyState, ErrorState } from "@/app/components/AssistantCoach";

const DEFAULT_MATCH_ID = 266310;
const DISTRIBUTION_COLORS = ["#b91c1c", "#a16207", "#0f766e", "#15803d", "#0369a1", "#6b21a8"];

export default function MatchLog() {
  const [matchId] = useState(DEFAULT_MATCH_ID);

  const matchLogQuery = useQuery({
    queryKey: ["matchLog", matchId],
    queryFn: () => getMatchLog(matchId),
    enabled: !!matchId,
  });

  const seasonStatsQuery = useQuery({
    queryKey: ["squad-scores-season", DEFAULT_MATCH_ID],
    queryFn: () => getSquadScores(DEFAULT_MATCH_ID),
    staleTime: 5 * 60 * 1000,
  });

  const groupedByResult = useMemo(() => {
    if (!matchLogQuery.data?.matches) return {};
    return matchLogQuery.data.matches.reduce(
      (acc, match) => {
        acc[match.result] = (acc[match.result] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }, [matchLogQuery.data]);

  const sortedMatches = useMemo(() => {
    if (!matchLogQuery.data?.matches) return [];
    return [...matchLogQuery.data.matches].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [matchLogQuery.data]);

  const chartConfig = {
    percentage: { label: "Percentage" },
    score: { label: "Score", color: "var(--info)" },
  };

  const distributionData = useMemo(() => {
    const ss = seasonStatsQuery.data?.season_stats?.score_distribution;
    if (!ss) return [];
    return Object.entries(ss).map(([range, percentage]) => ({
      range,
      percentage,
    }));
  }, [seasonStatsQuery.data]);

  const weeklyChartData = useMemo(() => {
    const weeklyAvgs = seasonStatsQuery.data?.season_stats?.weekly_averages;
    if (!weeklyAvgs) return [];
    return weeklyAvgs.map((value, index) => ({
      week: `W${index + 1}`,
      score: value,
    }));
  }, [seasonStatsQuery.data]);

  const totalAvg = useMemo(() => {
    const avgs = seasonStatsQuery.data?.season_stats?.weekly_averages;
    if (!avgs || avgs.length === 0) return 0;
    return avgs.reduce((a, b) => a + b, 0) / avgs.length;
  }, [seasonStatsQuery.data]);

  const isLoading = matchLogQuery.isLoading;
  const error = matchLogQuery.error;
  const data = matchLogQuery.data;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-8 w-48" />
        <div className="flex gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={`skeleton-stat-${i}`} className="h-20 w-28 rounded-xl" />
          ))}
        </div>
        <LoadingState count={6} variant="card" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Failed to load match log"
        message={error.message}
        onRetry={() => matchLogQuery.refetch()}
      />
    );
  }

  if (!data?.matches || data.matches.length === 0) {
    return (
      <EmptyState
        title="No matches found"
        description="Match log data is not available for the selected period."
      />
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primarytx">Match Log</h1>
        <p className="text-sm text-mutedtx mt-1">{data.matches.length} matches recorded</p>
      </div>

      <div className="flex flex-wrap gap-4">
        <StatsCard title="Total Matches" value={data.matches.length} />
        <StatsCard title="Wins" value={groupedByResult["W"] ?? 0} trend="up" severity="success" />
        <StatsCard title="Draws" value={groupedByResult["D"] ?? 0} severity="warning" />
        <StatsCard title="Losses" value={groupedByResult["L"] ?? 0} trend="down" severity="danger" />
      </div>

      {/* Season Analysis Charts */}
      {seasonStatsQuery.data?.season_stats && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-mutedtx">
            <span className="h-2 w-2 rounded-full bg-activetx" />
            <span>Season Analysis</span>
            <span className="h-px flex-1 bg-border-soft" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader className="border-b">
                <CardTitle>Season Performance Trend</CardTitle>
                <CardDescription>Weekly squad average score progression</CardDescription>
              </CardHeader>
              <CardContent className="px-2 sm:p-6">
                <ChartContainer config={chartConfig} className="h-[280px] w-full">
                  <BarChart data={weeklyChartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="score" fill="var(--info)" radius={6} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
              <div className="px-6 pb-4 text-sm text-muted-foreground">
                Season Avg: <span className="font-semibold">{totalAvg.toFixed(2)}</span>
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
                <CardDescription>Player performance distribution across the season</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <BarChart
                    accessibilityLayer
                    data={distributionData}
                    layout="vertical"
                    margin={{ left: 10, right: 10 }}
                  >
                    <YAxis dataKey="range" type="category" tickLine={false} tickMargin={10} axisLine={false} />
                    <XAxis dataKey="percentage" type="number" unit="%" />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="percentage" radius={6}>
                      {distributionData.map((_, index) => (
                        <Cell key={index} fill={DISTRIBUTION_COLORS[index % DISTRIBUTION_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </CardContent>
              <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="font-medium">Most scores fall between 3-6</div>
                <div className="text-muted-foreground">Based on all player ratings throughout the season</div>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {sortedMatches.map((match) => (
          <Link
            key={match.match_id}
            href={`/assistant-coach/match-log/${match.match_id}`}
          >
            <Card className="h-full cursor-pointer border-border hover:border-success transition-all duration-300 hover:-translate-y-1 hover:bg-elevatedbg">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <span className="text-xs px-2 py-1 rounded-full bg-activebg text-activetx">
                      Week {match.match_week}
                    </span>
                    <span className="text-sm text-mutedtx">
                      {new Date(match.date).toLocaleDateString()}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      match.result === "W"
                        ? "bg-success/15 text-success"
                        : match.result === "L"
                          ? "bg-danger/15 text-danger"
                          : "bg-warning/15 text-warning"
                    }`}
                  >
                    {match.result === "W" ? "Win" : match.result === "L" ? "Loss" : "Draw"}
                  </span>
                </div>

                <div className="text-center py-4">
                  <div className="text-sm text-mutedtx">{match.home_team}</div>
                  <div className="text-3xl font-bold my-2">
                    {match.home_score}
                    <span className="mx-3 text-mutedtx">-</span>
                    {match.away_score}
                  </div>
                  <div className="text-sm text-mutedtx">{match.away_team}</div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-mutedtx">{match.is_home ? "Home" : "Away"}</span>
                  <span className="font-medium text-primarytx">vs {match.opponent}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-mutedtx">Squad Score</p>
                    <p className="font-semibold text-primarytx">{match.squad_avg_score.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-mutedtx">Possession</p>
                    <p className="font-semibold text-primarytx">{match.possession.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-mutedtx">xG</p>
                    <p className="font-semibold text-primarytx">{match.total_xg.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-mutedtx">Shots</p>
                    <p className="font-semibold text-primarytx">{match.total_shots}</p>
                  </div>
                </div>

                <div className="pt-2 text-right text-sm text-success font-medium">
                  View Match →
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
