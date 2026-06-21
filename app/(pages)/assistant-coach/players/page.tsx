"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSquadScores } from "@/app/utils/mpaAPI/mpa";
import { useRouter } from "next/navigation";
import { Search, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  PlayerScoreCard,
  LoadingState,
  EmptyState,
  ErrorState,
} from "@/app/components/AssistantCoach";

const DEFAULT_MATCH_ID = 267506;

type SortKey = "score" | "trend" | "name" | "vaep" | "fit";

export default function PlayersList() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState("all");
  const [trendFilter, setTrendFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortAsc, setSortAsc] = useState(false);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["squad-scores", DEFAULT_MATCH_ID],
    queryFn: () => getSquadScores(DEFAULT_MATCH_ID),
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === "name");
    }
  };

  const filteredPlayers = useMemo(() => {
    if (!data?.players) return [];

    let players = data.players;

    if (search) {
      const term = search.toLowerCase();
      players = players.filter((p) => p.player_name.toLowerCase().includes(term));
    }
    if (positionFilter !== "all") {
      players = players.filter((p) => p.position_group === positionFilter);
    }
    if (trendFilter !== "all") {
      players = players.filter((p) => p.performance_trend === trendFilter);
    }

    return players.sort((a, b) => {
      const dir = sortAsc ? 1 : -1;
      switch (sortKey) {
        case "score":
          return (a.overall_score - b.overall_score) * dir;
        case "trend":
          return (a.trend_value - b.trend_value) * dir;
        case "name":
          return a.player_name.localeCompare(b.player_name) * dir;
        case "vaep":
          return (a.vaep_rating - b.vaep_rating) * dir;
        case "fit":
          return (a.position_fit_score - b.position_fit_score) * dir;
        default:
          return 0;
      }
    });
  }, [data, search, positionFilter, trendFilter, sortKey, sortAsc]);

  const positionGroups = useMemo(() => {
    if (!data?.players) return [];
    return [...new Set(data.players.map((p) => p.position_group))];
  }, [data]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="h-10 w-full sm:w-64 bg-activebg rounded-lg animate-pulse" />
          <div className="h-10 w-32 bg-activebg rounded-lg animate-pulse" />
          <div className="h-10 w-32 bg-activebg rounded-lg animate-pulse" />
        </div>
        <LoadingState count={8} variant="card" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Failed to load players"
        message={error.message}
        onRetry={() => refetch()}
      />
    );
  }

  if (!data?.players || data.players.length === 0) {
    return (
      <EmptyState
        title="No players found"
        description="Player data is not available for the current selection."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primarytx">Players</h1>
        <p className="text-sm text-mutedtx mt-1">
          {filteredPlayers.length} of {data.players.length} players
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedtx" />
          <Input
            placeholder="Search players..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={positionFilter} onValueChange={setPositionFilter}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Position" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Positions</SelectItem>
            {positionGroups.map((group) => (
              <SelectItem key={group} value={group}>
                {group}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={trendFilter} onValueChange={setTrendFilter}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Trend" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Trends</SelectItem>
            <SelectItem value="Improving">Improving</SelectItem>
            <SelectItem value="Stable">Stable</SelectItem>
            <SelectItem value="Declining">Declining</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortKey} onValueChange={(v: string) => setSortKey(v as SortKey)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="score">Score</SelectItem>
            <SelectItem value="vaep">VAEP</SelectItem>
            <SelectItem value="trend">Trend Value</SelectItem>
            <SelectItem value="fit">Fit Score</SelectItem>
            <SelectItem value="name">Name</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSortAsc((prev) => !prev)}
          className={`shrink-0 transition-colors ${sortAsc ? "bg-activebg text-activetx" : ""}`}
          title={sortAsc ? "Ascending" : "Descending"}
        >
          <ArrowUpDown className="h-4 w-4" />
        </Button>
      </div>

      {filteredPlayers.length === 0 ? (
        <EmptyState
          title="No matching players"
          description="Try adjusting your search or filter criteria."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredPlayers.map((player) => (
            <PlayerScoreCard
              key={player.player_id}
              playerName={player.player_name}
              overallScore={player.overall_score}
              position={player.position_label}
              trend={player.performance_trend}
              cluster={player.player_cluster}
              last5Scores={player.last_5_scores}
              trendValue={player.trend_value}
              positionFitScore={player.position_fit_score}
              vaepRating={player.vaep_rating}
              passAccuracy={player.pass_accuracy}
              onClick={() =>
                router.push(
                  `/assistant-coach/players/${encodeURIComponent(player.player_name)}`
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
