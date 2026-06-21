"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { FitnessPlayerStatus } from "@/app/types/fitnessTypes";
import { PositionLabel } from "@/app/types/medicalTypes";

type Props = {
  player: FitnessPlayerStatus;
};

const loadStyle: Record<string, string> = {
  Low: "text-info bg-info/12",
  Normal: "text-success bg-success/12",
  Elevated: "text-warning bg-warning/12",
  High: "text-danger bg-danger/12",
};

export default function FitnessPlayerCard({ player }: Props) {
  const initials = player.fullName?.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <Link href={`/fitness/players/${player.playerId}`}>
      <div className="card hover:border-primary/50 transition-colors h-full space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
            {initials}
          </div>
          <div>
            <h3 className="font-semibold">{player.fullName}</h3>
            <p className="text-sm text-muted-foreground">
              {PositionLabel[player.currentMainPosition] ?? "N/A"} &bull; #{player.playerNumber}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="card-glass p-2 text-center">
            <p className="text-muted-foreground text-xs">VO₂ Max</p>
            <p className="font-semibold">{player.vo2Max ?? "—"}</p>
          </div>
          <div className="card-glass p-2 text-center">
            <p className="text-muted-foreground text-xs">CMJ</p>
            <p className="font-semibold">{player.cmj ?? "—"}</p>
          </div>
          <div className="card-glass p-2 text-center">
            <p className="text-muted-foreground text-xs">Sprint 10m</p>
            <p className="font-semibold">{player.sprint10m ?? "—"}</p>
          </div>
          <div className="card-glass p-2 text-center">
            <p className="text-muted-foreground text-xs">RSI</p>
            <p className="font-semibold">{player.rsi ?? "—"}</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Fitness: {player.fitnessScore ?? "—"}
          </span>
          {player.loadStatus && (
            <span className={cn("badge", loadStyle[player.loadStatus])}>
              {player.loadStatus} Load
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
