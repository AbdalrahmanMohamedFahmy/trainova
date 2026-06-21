import type { ForecastData } from "@/app/types/assistantCoachingTypes";
import StatsCard from "./StatsCard";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

type Props = {
  forecast: ForecastData;
  isLoading?: boolean;
};

export default function ForecastCard({ forecast, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-5 space-y-4">
        <StatsCard title="Forecast" value="---" isLoading />
      </div>
    );
  }

  const trendIcon =
    forecast.trend_direction === "up" ? (
      <TrendingUp className="h-5 w-5 text-success" />
    ) : forecast.trend_direction === "down" ? (
      <TrendingDown className="h-5 w-5 text-danger" />
    ) : (
      <Minus className="h-5 w-5 text-mutedtx" />
    );

  return (
    <div className="rounded-xl border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-mutedtx">Performance Forecast</h3>
        {trendIcon}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-mutedtx">Current Avg</p>
          <p className="text-xl font-bold text-primarytx">{forecast.current_avg.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-mutedtx">Predicted Next</p>
          <p className="text-xl font-bold text-primarytx">{forecast.predicted_next.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-mutedtx">Confidence Interval</p>
          <p className="text-sm font-semibold text-primarytx">
            [{forecast.confidence_interval[0].toFixed(2)}, {forecast.confidence_interval[1].toFixed(2)}]
          </p>
        </div>
        <div>
          <p className="text-xs text-mutedtx">R² (Fit Quality)</p>
          <p className="text-sm font-semibold text-primarytx">{forecast.r_squared.toFixed(3)}</p>
        </div>
      </div>
    </div>
  );
}
