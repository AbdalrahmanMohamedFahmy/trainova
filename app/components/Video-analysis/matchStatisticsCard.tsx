import React from "react";
import CircularProgress from "../CircularProgress";
import { cn } from "@/lib/utils";

export default function MatchStatisticsCard() {
  return (
    <div className={cn("bg-secondarybg text-secondarytx p-6 rounded-xl items-start h-full space-y-12", "hover-glow-white")}>
      <h2 className=" text-xl">Team Metrics</h2>
<div className=" flex justify-center gap-8 items-center ">
  <CircularProgress value={62} label="Possession" color="text-emerald-500" />
  <CircularProgress value={89} label="Pass Acc." color="text-emerald-400" />
  <CircularProgress value={75} label="Press Success" color="text-blue-500" />
</div>      <div className="space-y-2">
        <div className="flex justify-between">
          <p className="key ">xG per Game</p>
          <p className="value ">2.34</p>
        </div>
        <div className="flex justify-between">
          <p className="key ">Shots per Game</p>
          <p className="value ">15.2</p>
        </div>
        <div className="flex justify-between">
          <p className="key ">Chances Created</p>
          <p className="value ">2.34</p>
        </div>
        <div className="flex justify-between">
          <p className="key ">PPDA</p>
          <p className="value ">2.34</p>
        </div>
      </div>
    </div>
  );
}
