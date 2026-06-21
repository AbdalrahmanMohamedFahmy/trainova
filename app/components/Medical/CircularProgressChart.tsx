"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

type ChartItem = {
  name: string;
  value: number;
  color: string;
};

type Props = {
  data: ChartItem[];

  label?: string;

  isAnimationActive?: boolean;

  size?: number;
};

export default function CircularProgressChart({
  data,
  label,

  size = 260,

  isAnimationActive = true,
}: Props) {
  const total = data.reduce(
    (acc, item) => acc + item.value,
    0
  );

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="relative"
        style={{
          width: size,
          height: size,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="78%"
              outerRadius="100%"
              paddingAngle={5}
              cornerRadius={999}
              isAnimationActive={isAnimationActive}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold">
        {total}
          </h2>

          <p className="text-sm text-muted-foreground">
            {total === 1 ? "Player" : "Players"}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: item.color,
              }}
            />

            <span className="text-sm text-muted-foreground">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {label && (
        <p className="text-sm font-medium">
          {label}
        </p>
      )}
    </div>
  );
}