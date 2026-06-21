"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSquadScores, getPlayerHeadToHead, getPlayer } from "@/app/utils/mpaAPI/mpa";
import { Search, GitCompareArrows } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatsCard, LoadingState, ErrorState, PlayerRadarChart } from "@/app/components/AssistantCoach";
import { Skeleton } from "@/components/ui/skeleton";

const DEFAULT_MATCH_ID = 267506;

export default function HeadToHead() {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");

  const squadQuery = useQuery({
    queryKey: ["squad-scores", DEFAULT_MATCH_ID],
    queryFn: () => getSquadScores(DEFAULT_MATCH_ID),
  });

  const player1Query = useQuery({
    queryKey: ["player", player1],
    queryFn: () => getPlayer(player1),
    enabled: !!player1,
  });

  const player2Query = useQuery({
    queryKey: ["player", player2],
    queryFn: () => getPlayer(player2),
    enabled: !!player2,
  });

  const h2hQuery = useQuery({
    queryKey: ["player-head-to-head", player1, player2],
    queryFn: () => getPlayerHeadToHead(player1, player2),
    enabled: !!player1 && !!player2,
  });

  const allPlayers = useMemo(() => {
    if (!squadQuery.data?.players) return [];
    return [...squadQuery.data.players].sort((a, b) =>
      a.player_name.localeCompare(b.player_name)
    );
  }, [squadQuery.data]);

  const filteredPlayers1 = useMemo(() => {
    if (!player1) return allPlayers;
    return allPlayers.filter((p) =>
      p.player_name.toLowerCase().includes(player1.toLowerCase())
    );
  }, [allPlayers, player1]);

  const filteredPlayers2 = useMemo(() => {
    if (!player2) return allPlayers;
    return allPlayers.filter((p) =>
      p.player_name.toLowerCase().includes(player2.toLowerCase())
    );
  }, [allPlayers, player2]);

  const radar1 = player1Query.data?.charts.radar;
  const radar2 = player2Query.data?.charts.radar;

  const comparisonStats = useMemo(() => {
    if (!player1Query.data || !player2Query.data) return [];
    const p1 = player1Query.data;
    const p2 = player2Query.data;
    return [
      { category: "Avg Overall", p1: p1.avg_overall.toFixed(2), p2: p2.avg_overall.toFixed(2) },
      { category: "Matches Played", p1: String(p1.matches_played), p2: String(p2.matches_played) },
      { category: "Total VAEP", p1: (p1.charts.vaep.totals.offensive + p1.charts.vaep.totals.defensive).toFixed(2), p2: (p2.charts.vaep.totals.offensive + p2.charts.vaep.totals.defensive).toFixed(2) },
      { category: "Trend", p1: p1.trend, p2: p2.trend },
      { category: "Best Score", p1: p1.charts.trend.length > 0 ? Math.max(...p1.charts.trend.map((t: { overall: number }) => t.overall)).toFixed(2) : "-", p2: p2.charts.trend.length > 0 ? Math.max(...p2.charts.trend.map((t: { overall: number }) => t.overall)).toFixed(2) : "-" },
    ];
  }, [player1Query.data, player2Query.data]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primarytx">Head-to-Head</h1>
        <p className="text-sm text-mutedtx mt-1">Compare two players side by side</p>
      </div>

      {/* Player Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Player 1 */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-primarytx">Player 1</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedtx" />
            <Input
              placeholder="Search player..."
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
              className="pl-9"
            />
          </div>
          {player1 && filteredPlayers1.length > 0 && (
            <div className="max-h-48 overflow-y-auto rounded-lg border bg-card">
              {filteredPlayers1.slice(0, 10).map((p) => (
                <button
                  key={p.player_id}
                  onClick={() => setPlayer1(p.player_name)}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-elevatedbg transition-colors"
                >
                  {p.player_name}
                </button>
              ))}
            </div>
          )}
          {player1Query.isLoading && <Skeleton className="h-24 w-full rounded-xl" />}
          {player1Query.data && (
            <StatsCard
              title={player1Query.data.player_name}
              value={player1Query.data.avg_overall.toFixed(2)}
              subtitle={`${player1Query.data.position} · ${player1Query.data.matches_played} matches`}
            />
          )}
        </div>

        {/* Player 2 */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-primarytx">Player 2</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedtx" />
            <Input
              placeholder="Search player..."
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
              className="pl-9"
            />
          </div>
          {player2 && filteredPlayers2.length > 0 && (
            <div className="max-h-48 overflow-y-auto rounded-lg border bg-card">
              {filteredPlayers2.slice(0, 10).map((p) => (
                <button
                  key={p.player_id}
                  onClick={() => setPlayer2(p.player_name)}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-elevatedbg transition-colors"
                >
                  {p.player_name}
                </button>
              ))}
            </div>
          )}
          {player2Query.isLoading && <Skeleton className="h-24 w-full rounded-xl" />}
          {player2Query.data && (
            <StatsCard
              title={player2Query.data.player_name}
              value={player2Query.data.avg_overall.toFixed(2)}
              subtitle={`${player2Query.data.position} · ${player2Query.data.matches_played} matches`}
            />
          )}
        </div>
      </div>

      {/* Comparison */}
      {player1 && player2 && (
        <div className="space-y-6">
          {/* Radar Comparison */}
          {radar1 && radar2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{player1}</CardTitle>
                  <CardDescription>Skill radar profile</CardDescription>
                </CardHeader>
                <CardContent>
                  <PlayerRadarChart labels={radar1.labels} values={radar1.values} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>{player2}</CardTitle>
                  <CardDescription>Skill radar profile</CardDescription>
                </CardHeader>
                <CardContent>
                  <PlayerRadarChart labels={radar2.labels} values={radar2.values} />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Stats Table */}
          <Card>
            <CardHeader>
              <CardTitle>Stat Comparison</CardTitle>
              <CardDescription>Side-by-side performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-center">{player1}</TableHead>
                    <TableHead className="text-center">{player2}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonStats.map((stat) => (
                    <TableRow key={stat.category}>
                      <TableCell className="font-medium">{stat.category}</TableCell>
                      <TableCell className="text-center font-semibold text-primarytx">
                        {stat.p1}
                      </TableCell>
                      <TableCell className="text-center font-semibold text-primarytx">
                        {stat.p2}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* API Head-to-Head Data */}
          {h2hQuery.isLoading && <LoadingState count={3} variant="card" />}
          {h2hQuery.isError && (
            <ErrorState
              title="Head-to-head data unavailable"
              message={h2hQuery.error?.message}
              onRetry={() => h2hQuery.refetch()}
            />
          )}
          {h2hQuery.data && h2hQuery.data.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Detailed Comparison</CardTitle>
                <CardDescription>Per-category head-to-head breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-center">{player1}</TableHead>
                      <TableHead className="text-center">{player2}</TableHead>
                      <TableHead className="text-center">Better</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {h2hQuery.data.map((item) => (
                      <TableRow key={item.category}>
                        <TableCell className="font-medium">{item.category}</TableCell>
                        <TableCell className="text-center text-primarytx">{String(item.player1_value)}</TableCell>
                        <TableCell className="text-center text-primarytx">{String(item.player2_value)}</TableCell>
                        <TableCell className="text-center">
                          <span
                            className={`text-xs font-bold px-2 py-1 rounded-full ${
                              item.winner === "player1"
                                ? "bg-success/20 text-success"
                                : item.winner === "player2"
                                  ? "bg-info/20 text-info"
                                  : "bg-warning/20 text-warning"
                            }`}
                          >
                            {item.winner === "player1"
                              ? player1
                              : item.winner === "player2"
                                ? player2
                                : "Tie"}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {!player1 && !player2 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <GitCompareArrows className="h-12 w-12 text-mutedtx mb-4" />
          <h3 className="text-lg font-semibold text-primarytx">Select two players to compare</h3>
          <p className="text-sm text-mutedtx mt-2">
            Use the search fields above to find and compare any two players
          </p>
        </div>
      )}
    </div>
  );
}
