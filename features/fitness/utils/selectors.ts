import type { FitnessPlayerStatus } from "../types";
import { RISK_THRESHOLDS } from "../constants";

export function getAverageMetric(
  players: FitnessPlayerStatus[],
  getter: (p: FitnessPlayerStatus) => number | null
): number | null {
  const nums = players
    .map(getter)
    .filter((n): n is number => n !== null);
  return nums.length > 0
    ? nums.reduce((a, b) => a + b, 0) / nums.length
    : null;
}

export function getRiskPlayers(
  players: FitnessPlayerStatus[]
): FitnessPlayerStatus[] {
  return players.filter((p) => {
    const ratio = p.footageLoadToCapacityRatio;
    if (ratio == null) return false;
    return ratio > RISK_THRESHOLDS.acRatioCriticalHigh || ratio < RISK_THRESHOLDS.acRatioCriticalLow;
  });
}

export function getModerateRiskPlayers(
  players: FitnessPlayerStatus[]
): FitnessPlayerStatus[] {
  return players.filter((p) => {
    const ratio = p.footageLoadToCapacityRatio;
    if (ratio == null) return false;
    return (
      (ratio > RISK_THRESHOLDS.acRatioHigh && ratio <= RISK_THRESHOLDS.acRatioCriticalHigh) ||
      (ratio >= RISK_THRESHOLDS.acRatioCriticalLow && ratio < RISK_THRESHOLDS.acRatioLow)
    );
  });
}

export function getCapacityDistribution(
  players: FitnessPlayerStatus[],
  thresholds: number[] = [60, 75, 90]
): { low: number; medium: number; high: number; elite: number } {
  const dist = { low: 0, medium: 0, high: 0, elite: 0 };
  for (const p of players) {
    const cap = p.calculatedCapacity;
    if (cap == null) continue;
    if (cap < thresholds[0]) dist.low++;
    else if (cap < thresholds[1]) dist.medium++;
    else if (cap < thresholds[2]) dist.high++;
    else dist.elite++;
  }
  return dist;
}

export function getLoadDistribution(
  players: FitnessPlayerStatus[]
): { low: number; normal: number; elevated: number; high: number } {
  const dist = { low: 0, normal: 0, elevated: 0, high: 0 };
  for (const p of players) {
    switch (p.footageStatus) {
      case "Low": dist.low++; break;
      case "Normal": dist.normal++; break;
      case "Elevated": dist.elevated++; break;
      case "High": dist.high++; break;
    }
  }
  return dist;
}

export function getPlayersByFootageStatus(
  players: FitnessPlayerStatus[],
  status: string
): FitnessPlayerStatus[] {
  if (!status || status === "All") return players;
  return players.filter((p) => p.footageStatus === status);
}

export function sortPlayersByCapacity(
  players: FitnessPlayerStatus[],
  direction: "asc" | "desc" = "desc"
): FitnessPlayerStatus[] {
  return [...players].sort((a, b) => {
    const aCap = a.calculatedCapacity ?? 0;
    const bCap = b.calculatedCapacity ?? 0;
    return direction === "desc" ? bCap - aCap : aCap - bCap;
  });
}

export function sortPlayersByLoad(
  players: FitnessPlayerStatus[],
  direction: "asc" | "desc" = "desc"
): FitnessPlayerStatus[] {
  return [...players].sort((a, b) => {
    const aLoad = a.playerCalculatedLoad ?? 0;
    const bLoad = b.playerCalculatedLoad ?? 0;
    return direction === "desc" ? bLoad - aLoad : aLoad - bLoad;
  });
}
