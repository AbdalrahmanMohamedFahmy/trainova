"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSeasonTrends } from "@/app/utils/mpaAPI/mpa";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CartesianGrid, Line, XAxis, LineChart, YAxis } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, LoadingState, EmptyState, ErrorState } from "@/app/components/AssistantCoach";

const COLORS = ["var(--success)", "var(--danger)", "var(--warning)", "var(--info)", "#ddff2f"];

export default function SeasonTrends() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["seasonTrends"],
    queryFn: getSeasonTrends,
  });

  const chartConfig = useMemo(() => {
    if (!data) return {};
    const config: Record<string, { label: string; color: string }> = {};
    data.score_evolution.players.forEach((player, index) => {
      config[player.player_name] = {
        label: player.player_name,
        color: COLORS[index % COLORS.length],
      };
    });
    return config;
  }, [data]);

  const chartData = useMemo(() => {
    if (!data) return [];
    return data.score_evolution.match_weeks.map((week, index) => {
      const row: Record<string, number | string> = { week };
      data.score_evolution.players.forEach((player) => {
        row[player.player_name] = player.scores[index] ?? 0;
      });
      return row;
    });
  }, [data]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-8 w-48" />
        <LoadingState count={8} variant="card" />
        <LoadingState variant="chart" />
        <LoadingState count={5} variant="table" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Failed to load season trends"
        message={error.message}
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return (
      <EmptyState
        title="No season data"
        description="Season trend data is not available."
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary Stats */}
      <div>
        <h1 className="text-2xl font-bold text-primarytx mb-4">Season Trends</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <StatsCard title="Avg Squad Score" value={data.summary.squad_avg_score.toFixed(2)} />
          <StatsCard title="Pass Accuracy" value={`${data.summary.avg_pass_accuracy.toFixed(1)}%`} />
          <StatsCard title="Dribble Success" value={`${data.summary.dribble_success_rate.toFixed(1)}%`} />
          <StatsCard title="Goals/Match" value={data.summary.goals_per_match.toFixed(2)} />
          <StatsCard title="Total Matches" value={data.summary.total_matches} />
          <StatsCard title="Total Goals" value={data.summary.total_goals_scored} />
          <StatsCard title="Total Dribbles" value={data.summary.total_dribbles} />
          <StatsCard title="Team xG" value={data.summary.team_xg.toFixed(2)} />
        </div>
      </div>

      {/* Performance Evolution */}
      <div>
        <h2 className="text-lg font-semibold text-primarytx mb-4">Performance Evolution</h2>
        <div className="rounded-xl border bg-card p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-64 shrink-0">
              <div className="rounded-lg border p-4">
                <h3 className="text-sm font-semibold mb-4 text-primarytx">Players</h3>
                <div className="space-y-3">
                  {data.score_evolution.players.map((player, index) => (
                    <div
                      key={player.player_name}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-muted transition-colors"
                    >
                      <div
                        className="h-3 w-3 rounded-full shrink-0"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium truncate text-primarytx">
                        {player.player_name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <CardHeader className="px-0">
                <CardTitle>Score Trajectories</CardTitle>
                <CardDescription>
                  Player score trajectories vs squad average across all match weeks
                </CardDescription>
              </CardHeader>
              <CardContent className="rounded-2xl p-2 mt-2 bg-elevatedbg">
                <ChartContainer config={chartConfig} className="h-[500px] w-full">
                  <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{ left: 12, right: 12 }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    {data.score_evolution.players.map((player, index) => (
                      <Line
                        key={player.player_name}
                        dataKey={player.player_name}
                        type="monotone"
                        stroke={COLORS[index % COLORS.length]}
                        strokeWidth={2.5}
                        dot={false}
                      />
                    ))}
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div>
        <h2 className="text-lg font-semibold text-primarytx mb-4">Performance Heatmap</h2>
        <div className="rounded-xl border bg-card overflow-x-auto p-4">
          <div className="grid grid-cols-[200px_repeat(10,72px)] gap-2 mb-3">
            <div className="text-sm font-semibold text-mutedtx">Player</div>
            {data.heatmap.match_weeks.map((week) => (
              <div key={week} className="text-center text-xs font-semibold text-mutedtx">
                MW{week}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {data.heatmap.players.map((player, index) => (
              <div
                key={player}
                className="grid grid-cols-[200px_repeat(10,72px)] gap-2 items-center"
              >
                <div className="text-primarytx font-medium truncate">{player}</div>
                {data.heatmap.scores[index].map((score, scoreIndex) => (
                  <div
                    key={scoreIndex}
                    className="h-10 rounded-md flex items-center justify-center text-sm font-semibold text-white"
                    style={{
                      background:
                        score >= 6.5 ? "#0f766e" : score >= 5 ? "#a16207" : "#b91c1c",
                    }}
                  >
                    {score.toFixed(1)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rankings Table */}
      <div>
        <h2 className="text-lg font-semibold text-primarytx mb-4">Player Rankings</h2>
        <div className="rounded-xl border bg-card">
          <Table>
            <TableCaption>Player Rankings</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Player</TableHead>
                <TableHead>Position Group</TableHead>
                <TableHead>Initials</TableHead>
                <TableHead>Avg Score</TableHead>
                <TableHead>Matches</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Trend Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.rankings.map((player) => (
                <TableRow key={player.player_name} className="cursor-pointer hover:bg-elevatedbg">
                  <TableCell>{player.rank}</TableCell>
                  <TableCell className="font-medium">{player.player_name}</TableCell>
                  <TableCell>{player.position_group}</TableCell>
                  <TableCell>{player.initials}</TableCell>
                  <TableCell>{player.avg_score.toFixed(2)}</TableCell>
                  <TableCell>{player.matches_played}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${
                        player.trend === "dn"
                          ? "bg-danger/20 text-danger"
                          : player.trend === "up"
                            ? "bg-success/20 text-success"
                            : "bg-warning/20 text-warning"
                      }`}
                    >
                      {player.trend === "up" ? "↗" : player.trend === "dn" ? "↘" : "→"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${
                        player.trend_value < 0
                          ? "bg-danger/20 text-danger"
                          : "bg-success/20 text-success"
                      }`}
                    >
                      {player.trend_value.toFixed(2)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
