import { PositionFlag, PositionLabel } from "@/app/types/medicalTypes";

export function getPositionLabel(position: number): string {
  return PositionLabel[position] ?? `Pos(${position})`;
}

export function parsePositionFlags(flags: number): number[] {
  return Object.values(PositionFlag)
    .filter((v): v is number => typeof v === "number")
    .filter((flag) => (flags & flag) !== 0);
}

export function getPositionLabels(flags: number): string[] {
  return parsePositionFlags(flags).map(getPositionLabel);
}

export function groupByPosition<T extends { currentMainPosition: number }>(
  items: T[]
): Map<number, T[]> {
  const map = new Map<number, T[]>();
  for (const item of items) {
    const pos = item.currentMainPosition;
    if (!map.has(pos)) map.set(pos, []);
    map.get(pos)!.push(item);
  }
  return map;
}
