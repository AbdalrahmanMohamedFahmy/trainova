"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPlayer } from "@/app/utils/mpaAPI/mpa";
import { useParams } from "next/navigation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
  StatsCard,
  LoadingState,
  EmptyState,
  ErrorState,
  PlayerRadarChart,
} from "@/app/components/AssistantCoach";

const scoreColors = [
  "bg-info text-info",
  "bg-danger text-danger",
  "bg-success text-success",
  "bg-warning text-warning",
  "text-[oklch(0.68_0.18_295)]",
  "text-[oklch(0.82_0.17_85)]",
  "text-[oklch(0.75_0.15_195)]",
];
const scoreBarColors = [
  "bg-info",
  "bg-danger",
  "bg-success",
  "bg-warning",
  "bg-[oklch(0.68_0.18_295)]",
  "bg-[oklch(0.82_0.17_85)]",
  "bg-[oklch(0.75_0.15_195)]",
];

const percent = (value: number) => `${Math.min(value * 10, 100)}%`;
const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function PlayerDeepDive() {
  const params = useParams();
  const playerName = decodeURIComponent(params.player_name as string);

  const playerQuery = useQuery({
    queryKey: ["player", playerName],
    queryFn: () => getPlayer(playerName),
    enabled: !!playerName,
  });

  const isLoading = playerQuery.isLoading;
  const isError = playerQuery.isError;
  const data = playerQuery.data;

  const categories = useMemo(() => {
    if (!data) return [];
    return data.charts.radar.labels.map((label, index) => ({
      name: label,
      value: data.charts.radar.values[index],
    }));
  }, [data]);

  const strengths = useMemo(() => {
    return [...categories].sort((a, b) => b.value - a.value).slice(0, 3);
  }, [categories]);

  const weaknesses = useMemo(() => {
    return [...categories].sort((a, b) => a.value - b.value).slice(0, 2);
  }, [categories]);

  const radarData = useMemo(() => {
    if (!data) return [];
    return data.charts.radar.labels.map((label, index) => ({
      skill: label,
      value: Number(data.charts.radar.values[index].toFixed(2)),
    }));
  }, [data]);

  const trendData = useMemo(() => {
    if (!data) return [];
    return data.charts.trend.map((item) => ({
      ...item,
      label: formatDate(item.date),
      overall: Number(item.overall.toFixed(2)),
      rolling_avg: Number(item.rolling_avg.toFixed(2)),
    }));
  }, [data]);

  const vaepData = useMemo(() => {
    if (!data) return [];
    return data.charts.vaep.timeline.map((item) => ({
      ...item,
      label: formatDate(item.date),
      vaep: Number(item.vaep.toFixed(2)),
    }));
  }, [data]);

  const totalVaep = useMemo(() => {
    if (!data) return 0;
    return data.charts.vaep.totals.offensive + data.charts.vaep.totals.defensive;
  }, [data]);

  const highestSkill = useMemo(() => {
    if (!data) return null;
    return [...data.charts.breakdown].sort((a, b) => b.value - a.value)[0];
  }, [data]);

  const lowestSkill = useMemo(() => {
    if (!data) return null;
    return [...data.charts.breakdown].sort((a, b) => a.value - b.value)[0];
  }, [data]);

  const bestMatch = useMemo(() => {
    if (trendData.length === 0) return null;
    return trendData.reduce((a, b) => (b.overall > a.overall ? b : a));
  }, [trendData]);

  const worstMatch = useMemo(() => {
    if (trendData.length === 0) return null;
    return trendData.reduce((a, b) => (b.overall < a.overall ? b : a));
  }, [trendData]);

  const getVaep = (date: string) =>
    vaepData.find((v) => v.date === date)?.vaep ?? 0;

  const chartConfig = {
    overall: { label: "Overall", color: "var(--info)" },
    rolling_avg: { label: "Rolling Avg", color: "var(--warning)" },
    value: { label: "Score", color: "var(--activetx)" },
    vaep: { label: "VAEP", color: "var(--success)" },
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <LoadingState variant="detail" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load player"
        message={playerQuery.error?.message}
        onRetry={() => playerQuery.refetch()}
      />
    );
  }

  if (!data) {
    return (
      <EmptyState
        title="Player not found"
        description={`No data available for "${playerName}".`}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-xl border border-info/40 bg-secondarybg p-5 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-center">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-info text-2xl font-black text-primarybg shadow-[0_0_0_6px_var(--activebg)]">
              {getInitials(data.player_name)}
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-primarytx">{data.player_name}</h1>
              <p className="text-sm text-mutedtx">
                {data.position} / Cluster: {data.cluster} / Matches: {data.matches_played} /
                Trend: {data.trend}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex min-h-6 items-center rounded-full bg-activebg px-3 text-[11px] font-black text-activetx">
                  {data.trend}
                </span>
                {highestSkill && (
                  <span className="inline-flex min-h-6 items-center rounded-full bg-activebg px-3 text-[11px] font-black text-activetx">
                    Best: {highestSkill.name} {highestSkill.value.toFixed(2)}
                  </span>
                )}
                {lowestSkill && (
                  <span className="inline-flex min-h-6 items-center rounded-full bg-activebg px-3 text-[11px] font-black text-activetx">
                    Lowest: {lowestSkill.name} {lowestSkill.value.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard title="Avg Overall" value={data.avg_overall.toFixed(2)} />
            <StatsCard title="Matches" value={data.matches_played} />
            <StatsCard
              title="Position Percentile"
              value={`P${data.charts.percentiles.in_position.toFixed(0)}`}
            />
            <StatsCard title="Total VAEP" value={totalVaep.toFixed(2)} />
          </div>
        </div>

        {/* Dimension Scores */}
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-7">
          {data.charts.breakdown.map((item, index) => (
            <div
              key={item.name}
              className="rounded-xl border border-border bg-glassbg p-3"
            >
              <div className={`text-center ${scoreColors[index]?.split(" ")[1] ?? "text-primarytx"}`}>
                {item.value.toFixed(1)}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surfacebg">
                <div
                  className={`h-full rounded-full ${scoreBarColors[index]}`}
                  style={{ width: percent(item.value) }}
                />
              </div>
              <div className="mt-2 text-center text-xs text-mutedtx">{item.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Summary */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="text-lg font-bold mb-4 text-primarytx">AI Season Summary</h3>
        <p className="text-sm text-muted-foreground leading-7">
          {data.player_name} played <strong>{data.matches_played}</strong> matches this season
          with an average rating of <strong>{data.avg_overall.toFixed(2)}</strong>.
          <br />
          Ranked in the <strong>{Math.round(data.charts.percentiles.in_league)}</strong>th
          percentile across the league and{" "}
          <strong>{Math.round(data.charts.percentiles.in_position)}</strong>th percentile among
          players in the same position.
          <br />
          Strongest areas: <strong>{strengths.map((s) => s.name).join(", ")}</strong>.
          <br />
          Weakest areas: <strong>{weaknesses.map((w) => w.name).join(", ")}</strong>.
          <br />
          Overall performance trend remained <strong>{data.trend}</strong>.
        </p>
      </div>

      {/* Best/Worst Match */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border p-5 bg-card">
          <h3 className="font-bold text-success mb-3">Best Match</h3>
          <div className="space-y-2 text-sm">
            <p><strong>Date:</strong> {bestMatch?.date ?? "-"}</p>
            <p><strong>Rating:</strong> {bestMatch?.overall.toFixed(2) ?? "-"}</p>
            <p><strong>VAEP:</strong> {bestMatch ? getVaep(bestMatch.date).toFixed(2) : "-"}</p>
          </div>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <h3 className="font-bold text-danger mb-3">Worst Match</h3>
          <div className="space-y-2 text-sm">
            <p><strong>Date:</strong> {worstMatch?.date ?? "-"}</p>
            <p><strong>Rating:</strong> {worstMatch?.overall.toFixed(2) ?? "-"}</p>
            <p><strong>VAEP:</strong> {worstMatch ? getVaep(worstMatch.date).toFixed(2) : "-"}</p>
          </div>
        </div>
      </div>

      {/* Analysis Charts */}
      <div>
        <div className="my-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-wider text-mutedtx">
          <span className="h-2 w-2 rounded-full bg-activetx" />
          <span>Season ML Analysis</span>
          <span className="h-px flex-1 bg-border-soft" />
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Score Trend */}
          <Card className="border-border bg-glassbg lg:col-span-6">
            <CardHeader>
              <CardTitle>Match Score Trend</CardTitle>
              <CardDescription>Overall vs rolling average</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[320px] w-full">
                <LineChart data={trendData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} domain={[3, 8]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line dataKey="overall" stroke="var(--info)" strokeWidth={3} dot={false} />
                  <Line
                    dataKey="rolling_avg"
                    stroke="var(--warning)"
                    strokeDasharray="6 6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Radar Chart */}
          <Card className="border-border bg-glassbg lg:col-span-6">
            <CardHeader>
              <CardTitle>Skill Radar</CardTitle>
              <CardDescription>Multi-dimensional performance profile</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[320px] w-full">
                {radarData.length > 0 && <PlayerRadarChart labels={data.charts.radar.labels} values={data.charts.radar.values} />}
              </div>
            </CardContent>
          </Card>

          {/* VAEP Bar Chart */}
          <Card className="border-border bg-glassbg lg:col-span-6">
            <CardHeader>
              <CardTitle>VAEP Match Impact</CardTitle>
              <CardDescription>Positive vs negative contribution per match</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[280px] w-full">
                <BarChart data={vaepData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="vaep" radius={4}>
                    {vaepData.map((item) => (
                      <Cell
                        key={`${item.idx}-${item.date}`}
                        fill={item.vaep >= 0 ? "var(--success)" : "var(--danger)"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Percentiles */}
          <Card className="border-border bg-glassbg lg:col-span-3">
            <CardHeader>
              <CardTitle>Percentile Rankings</CardTitle>
              <CardDescription>Relative model standing</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {(["in_team", "in_league", "in_position"] as const).map((key) => (
                <div key={key} className="grid grid-cols-[90px_1fr_64px] items-center gap-3 text-xs font-black">
                  <span className="text-secondarytx">
                    {key === "in_team" ? "In Team" : key === "in_league" ? "In League" : "In Position"}
                  </span>
                  <div className="h-2 overflow-hidden rounded-full bg-surfacebg">
                    <div
                      className="h-full rounded-full bg-activetx"
                      style={{ width: `${data.charts.percentiles[key]}%` }}
                    />
                  </div>
                  <strong className="text-right text-activetx">
                    {data.charts.percentiles[key].toFixed(2)}%
                  </strong>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* VAEP Totals */}
          <Card className="border-border bg-glassbg lg:col-span-3">
            <CardHeader>
              <CardTitle>VAEP Totals</CardTitle>
              <CardDescription>Offensive and defensive contribution</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {[
                { label: "Offensive", value: data.charts.vaep.totals.offensive.toFixed(2) },
                { label: "Defensive", value: data.charts.vaep.totals.defensive.toFixed(2) },
                { label: "Total", value: totalVaep.toFixed(2) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="grid min-h-20 place-items-center rounded-xl border border-border bg-surfacebg p-4 text-center"
                >
                  <strong className="block text-2xl font-black text-activetx">{stat.value}</strong>
                  <span className="mt-1 block text-[11px] font-black uppercase text-mutedtx">{stat.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Position Comparison */}
          {data.charts.position_comparison.length > 0 && (
            <Card className="border-border bg-glassbg lg:col-span-6">
              <CardHeader>
                <CardTitle>Player vs Position Avg</CardTitle>
                <CardDescription>Category comparison</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                {data.charts.position_comparison.map((item) => (
                  <div
                    key={item.name}
                    className="grid grid-cols-[92px_1fr_44px] items-center gap-3 text-xs font-black"
                  >
                    <span className="text-secondarytx">{item.name}</span>
                    <div className="grid gap-1">
                      <div className="h-1.5 overflow-hidden rounded-full bg-surfacebg">
                        <div
                          className="h-full rounded-full bg-activetx"
                          style={{ width: percent(item.player) }}
                        />
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-surfacebg">
                        <div
                          className="h-full rounded-full bg-info"
                          style={{ width: percent(item.position_avg) }}
                        />
                      </div>
                    </div>
                    <strong className="text-right text-activetx">{item.player.toFixed(1)}</strong>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Match Log Table */}
      <div>
        <div className="my-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-wider text-mutedtx">
          <span className="h-2 w-2 rounded-full bg-activetx" />
          <span>Full Season Match Log</span>
          <span className="h-px flex-1 bg-border-soft" />
        </div>

        <Card className="border-border bg-glassbg">
          <CardHeader>
            <CardTitle>{data.matches_played} Matches - All Available Statistics</CardTitle>
            <CardDescription>Dates, overall score, rolling average, and VAEP impact</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-[460px] overflow-auto">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border-soft text-left text-[11px] uppercase text-mutedtx">
                    <th className="sticky top-0 bg-glassbg px-3 py-3">Week</th>
                    <th className="sticky top-0 bg-glassbg px-3 py-3">Date</th>
                    <th className="sticky top-0 bg-glassbg px-3 py-3">Overall</th>
                    <th className="sticky top-0 bg-glassbg px-3 py-3">Rolling Avg</th>
                    <th className="sticky top-0 bg-glassbg px-3 py-3">VAEP</th>
                    <th className="sticky top-0 bg-glassbg px-3 py-3">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {data.charts.trend.map((match, index) => {
                    const vaep = data.charts.vaep.timeline[index]?.vaep ?? 0;
                    const previous =
                      index > 0 ? data.charts.trend[index - 1].overall : match.overall;
                    const improving = match.overall >= previous;

                    return (
                      <tr key={match.idx} className="border-b border-border-soft">
                        <td className="px-3 py-3 font-black text-mutedtx">
                          W{String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="px-3 py-3 font-black text-primarytx">{match.date}</td>
                        <td
                          className={`px-3 py-3 font-black ${
                            match.overall >= data.avg_overall
                              ? "text-success"
                              : "text-warning"
                          }`}
                        >
                          {match.overall.toFixed(2)}
                        </td>
                        <td className="px-3 py-3 font-bold text-secondarytx">
                          {match.rolling_avg.toFixed(2)}
                        </td>
                        <td
                          className={`px-3 py-3 font-black ${
                            vaep >= 0 ? "text-success" : "text-danger"
                          }`}
                        >
                          {vaep.toFixed(3)}
                        </td>
                        <td className="px-3 py-3 font-bold text-secondarytx">
                          {improving ? "Improving" : "Declining"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
