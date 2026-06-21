"use client";

import { useEffect, useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

type Props = {
  labels: string[];
  values: number[];
  height?: number;
};

export default function PlayerRadarChart({ labels, values, height = 300 }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const data = labels.map((label, i) => ({
    skill: label,
    value: Number(values[i]?.toFixed(2)),
    fullMark: 10,
  }));

  if (!mounted) {
    return <div style={{ height }} />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis
          dataKey="skill"
          tick={{ fill: "var(--mutedtx)", fontSize: 11, fontWeight: 600 }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 10]}
          tick={{ fill: "var(--mutedtx)", fontSize: 10 }}
        />
        <Radar
          dataKey="value"
          stroke="var(--info)"
          fill="var(--info)"
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
