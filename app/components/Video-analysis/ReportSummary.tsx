import React from "react";
import { cn } from "@/lib/utils";

export default function ReportSummary() {
  return (
    <div className={cn("bg-secondarybg p-4 rounded-xl items-start mb-8", "hover-glow-white")}>
      <h1 className=" text-2xl font-semibold">Executive Summary</h1>
      <p className=" opacity-50">
        The opponent plays a possession-based 4-3-3 system with a high defensive
        line averaging 42 meters from their goal. Their primary threat comes
        from wide areas, particularly through Vinícius Júnior on the left wing,
        who completes 4.2 successful dribbles per game. Jude Bellingham is
        dangerous arriving late into the box with 0.45 xG per 90 from midfield
        positions. The key vulnerability is their susceptibility to
        counter-attacks due to the high line, and set-piece defending at the
        near post.
      </p>
    </div>
  );
}
