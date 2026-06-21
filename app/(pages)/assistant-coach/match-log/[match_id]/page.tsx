"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getMatchLog, getSquadScores } from "@/app/utils/mpaAPI/mpa";
import type { Event as MatchEvent } from "@/app/types/mpaTypes";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  ReferenceDot,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, LoadingState, EmptyState, ErrorState } from "@/app/components/AssistantCoach";

const chartConfig = {
  xg: {
    label: "xG",
    color: "var(--success)",
  },
} satisfies ChartConfig;

const trendDisplay: Record<string, { label: string; className: string }> = {
  Improving: { label: "↗ Improving", className: "text-success font-medium" },
  Stable: { label: "→ Stable", className: "text-warning font-medium" },
  Declining: { label: "↘ Declining", className: "text-danger font-medium" },
};

export default function MatchLogDetails() {
  const match_id = useParams().match_id;
  const numericMatchId = Number(match_id);

  const matchLogQuery = useQuery({
    queryKey: ["matchLog", numericMatchId],
    queryFn: () => getMatchLog(numericMatchId),
    enabled: !!numericMatchId,
  });

  const squadQuery = useQuery({
    queryKey: ["squad-scores-detail", numericMatchId],
    queryFn: () => getSquadScores(numericMatchId),
    enabled: !!numericMatchId,
  });

  const chartData = useMemo(() => {
    if (!matchLogQuery.data?.detail?.events) return [];
    return matchLogQuery.data.detail.events
      .filter((event: MatchEvent) => event.xg !== null)
      .map((event: MatchEvent) => ({
        minute: event.minute,
        xg: event.xg!,
        player: event.player_name,
        type: event.event_type,
        outcome: event.outcome,
      }));
  }, [matchLogQuery.data]);

  const goals = useMemo(() => {
    return chartData.filter(
      (event: MatchEvent) => event.type === "Shot" && event.outcome === "Goal"
    );
  }, [chartData]);

  const outcomeStats = useMemo(() => {
    if (!matchLogQuery.data?.detail?.events) return {};
    return matchLogQuery.data.detail.events.reduce(
      (acc: Record<string, number>, event: MatchEvent) => {
        if (event.outcome && event.outcome !== "nan") {
          acc[event.outcome] = (acc[event.outcome] || 0) + 1;
        }
        return acc;
      },
      {} as Record<string, number>
    );
  }, [matchLogQuery.data]);

  const isLoading = matchLogQuery.isLoading;
  const error = matchLogQuery.error;
  const d = matchLogQuery.data?.detail;
  const squad = squadQuery.data;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-24 w-full rounded-xl" />
        <LoadingState variant="chart" />
        <LoadingState count={5} variant="table" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Failed to load match details"
        message={error.message}
        onRetry={() => matchLogQuery.refetch()}
      />
    );
  }

  if (!d) {
    return (
      <EmptyState
        title="Match not found"
        description={`No details available for match ID ${match_id}.`}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Match Header */}
      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <div className="text-lg font-semibold text-primarytx">{d.home_team}</div>
            <div className="text-sm text-muted-foreground">Home</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primarytx">
              {d.home_score} - {d.away_score}
            </div>
            <div className="text-xs text-muted-foreground">Full Time</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-primarytx">{d.away_team}</div>
            <div className="text-sm text-muted-foreground">Away</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center text-sm">
          <div className="rounded-lg border bg-glassbg p-3">
            <div className="text-muted-foreground">Possession</div>
            <div className="font-medium text-primarytx">{d.possession}%</div>
          </div>
          <div className="rounded-lg border bg-glassbg p-3">
            <div className="text-muted-foreground">xG</div>
            <div className="font-medium text-primarytx">{d.total_xg.toFixed(2)}</div>
          </div>
          <div className="rounded-lg border bg-glassbg p-3">
            <div className="text-muted-foreground">Shots</div>
            <div className="font-medium text-primarytx">{d.total_shots}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {Object.entries(outcomeStats).map(([outcome, count]) => (
            <span
              key={outcome}
              className="rounded-full bg-activebg px-2 py-1 font-medium text-activetx"
            >
              {outcome}: {count}
            </span>
          ))}
        </div>

        <div className="flex justify-between text-xs text-muted-foreground border-t pt-4">
          <span>Match Week: {d.match_week}</span>
          <span>Date: {d.date}</span>
          <span
            className={`p-2 rounded-2xl ${
              d.result === "W"
                ? "bg-success/20 text-success"
                : "bg-danger/20 text-danger"
            }`}
          >
            Result: {d.result}
          </span>
        </div>
      </div>

      {/* Team Stats — merged from Squad Performance */}
      {squad?.team_stats && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-mutedtx">
            <span className="h-2 w-2 rounded-full bg-activetx" />
            <span>Team Stats</span>
            <span className="h-px flex-1 bg-border-soft" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <StatsCard title="Total Shots" value={squad.team_stats.total_shots} />
            <StatsCard title="Total Passes" value={squad.team_stats.total_passes} />
            <StatsCard title="Total xG" value={squad.team_stats.total_xg.toFixed(2)} />
            <StatsCard title="Dribble Success" value={`${squad.team_stats.dribble_success_pct.toFixed(1)}%`} />
            <StatsCard title="Pass Accuracy" value={`${squad.team_stats.pass_accuracy.toFixed(1)}%`} />
            <StatsCard title="Shots on Target" value={squad.team_stats.shots_on_target} />
            <StatsCard title="Team VAEP" value={squad.team_stats.team_vaep.toFixed(2)} />
          </div>
        </div>
      )}

      {/* xG Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>xG Timeline</CardTitle>
          <CardDescription>Expected Goals generated during the match</CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <div className="flex items-center justify-center h-[350px] text-sm text-mutedtx">
              No xG data available for this match
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <LineChart
                accessibilityLayer
                data={chartData}
                margin={{ left: 12, right: 12 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="minute"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  domain={["dataMin", "dataMax+0.4"]}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      formatter={(
                        value: string,
                        _name: string,
                        item: { payload: Record<string, string> }
                      ) => {
                        const payload = item.payload;
                        return (
                          <div className="space-y-1">
                            <div className="font-medium">{payload.player}</div>
                            <div>Minute: {payload.minute}</div>
                            <div>xG: {payload.xg}</div>
                            <div>{payload.outcome}</div>
                          </div>
                        );
                      }}
                    />
                  }
                />
                <Line
                  dataKey="xg"
                  type="monotone"
                  stroke="var(--success)"
                  strokeWidth={2}
                  dot
                />
                {goals.map((goal, index) => (
                  <ReferenceDot
                    key={index}
                    x={goal.minute}
                    y={goal.xg}
                    r={8}
                    fill="gold"
                    stroke="orange"
                    label={{ value: "⚽", position: "top" }}
                  />
                ))}
              </LineChart>
            </ChartContainer>
          )}
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2 leading-none font-medium">
            Match xG events
            <TrendingUp className="h-4 w-4" />
          </div>
          <div className="text-muted-foreground">Showing all shots with xG values</div>
        </CardFooter>
      </Card>

      {/* Player Stats Table — enhanced with Squad Performance data */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-mutedtx">
          <span className="h-2 w-2 rounded-full bg-activetx" />
          <span>Player Performance</span>
          <span className="h-px flex-1 bg-border-soft" />
        </div>
        <div className="rounded-xl border bg-card">
          <Table>
            <TableCaption>Match Player Statistics</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>Pos</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>VAEP</TableHead>
                <TableHead>Passes</TableHead>
                <TableHead>Pass %</TableHead>
                <TableHead>Shots</TableHead>
                <TableHead>xG</TableHead>
                <TableHead>Dribble %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {d.players.map((player) => {
                const squadPlayer = squad?.players?.find(
                  (sp) => sp.player_id === player.player_id
                );
                const trend = squadPlayer?.performance_trend;
                const trendMeta = trend ? trendDisplay[trend] : null;
                const recentForm = squadPlayer?.last_5_scores?.length
                  ? squadPlayer.last_5_scores.reduce((a, b) => a + b, 0) / squadPlayer.last_5_scores.length
                  : null;

                return (
                  <TableRow
                    key={player.player_id}
                    className="hover:bg-elevatedbg"
                  >
                    <TableCell className="font-medium">{player.player_name}</TableCell>
                    <TableCell>{player.position_group}</TableCell>
                    <TableCell
                      className={`font-semibold ${
                        player.overall_score >= 7
                          ? "text-success"
                          : player.overall_score >= 5
                            ? "text-warning"
                            : "text-danger"
                      }`}
                    >
                      {player.overall_score.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      {trendMeta ? (
                        <span className={trendMeta.className}>{trendMeta.label}</span>
                      ) : (
                        <span className="text-mutedtx">-</span>
                      )}
                      {recentForm !== null && (
                        <div className="text-[10px] text-mutedtx">
                          Form: {recentForm.toFixed(2)}
                        </div>
                      )}
                    </TableCell>
                    <TableCell
                      className={
                        player.vaep_rating >= 0
                          ? "text-success font-semibold"
                          : "text-danger font-semibold"
                      }
                    >
                      {player.vaep_rating.toFixed(2)}
                    </TableCell>
                    <TableCell>{player.passes}</TableCell>
                    <TableCell>{player.pass_accuracy.toFixed(1)}%</TableCell>
                    <TableCell>{player.shots}</TableCell>
                    <TableCell>{player.xg?.toFixed(2) ?? "-"}</TableCell>
                    <TableCell>{player.dribble_success_rate.toFixed(1)}%</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
