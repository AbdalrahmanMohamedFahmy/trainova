export function calculateInjuryRate(
  totalPlayers: number,
  totalInjured: number
): number {
  if (totalPlayers === 0) return 0;
  return Math.round((totalInjured / totalPlayers) * 100);
}

export function calculateAvailabilityPercentage(
  totalPlayers: number,
  totalInjured: number
): number {
  if (totalPlayers === 0) return 0;
  return Math.round(((totalPlayers - totalInjured) / totalPlayers) * 100);
}
