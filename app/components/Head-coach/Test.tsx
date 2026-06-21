"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { match: "M1", score: 1.2, xG: 1.5 },
  { match: "M2", score: 2.0, xG: 1.8 },
  { match: "M3", score: 0.8, xG: 1.2 },
  { match: "M4", score: 2.4, xG: 2.1 },
  { match: "M5", score: 1.5, xG: 1.4 },
  { match: "M6", score: 3.0, xG: 2.5 },
]

const chartConfig = {
  score: {
    label: "Scoring Rate",
    color: "hsl(var(--chart-1))", // استخدام المتغيرات لضمان التوافق مع الثيم
  },
  xG: {
    label: "Expected Goals (xG)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function TeamScoringChart() {
  return (
    <Card className="bg-thirdbg  border-slate-800 shadow-2xl">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold tracking-tight">Team Scoring Rate</CardTitle>
        <CardDescription className="text-slate-400">
          Performance analysis: Goals vs Expected Goals (xG)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={chartData} margin={{ left: -20, right: 10, top: 10 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-score)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-score)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorXG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-xG)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="var(--color-xG)" stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#1e293b" />
            
            <XAxis
              dataKey="match"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />
            
            <YAxis 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />

            <ChartTooltip 
              cursor={{ stroke: '#334155', strokeWidth: 1 }}
              content={<ChartTooltipContent indicator="line" />} 
            />
            
            <Area
              dataKey="xG"
              type="natural"
              fill="url(#colorXG)"
              stroke="var(--color-xG)"
              strokeWidth={2}
              strokeDasharray="4 4"
            />

            <Area
            className="text-blue-200"
              dataKey="score"
              type="natural"
              fill="url(#colorScore)"
              strokeWidth={3}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}