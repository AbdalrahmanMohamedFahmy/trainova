import React from "react";
import { ChartPieDonutActive } from "../PieChart";
import { ChartLineDefault } from "../LineChart";

export default function ChartCard() {
  return (
    <div
      className="
      
    grid grid-cols-12 gap-4"
    >
      <div className="col-span-6">
        <ChartPieDonutActive title="Injury Types Distribution"></ChartPieDonutActive>
      </div>
      <div className="col-span-6">
        <ChartLineDefault
          title="Monthly Injury Trend
"
        ></ChartLineDefault>
      </div>
    </div>
  );
}
