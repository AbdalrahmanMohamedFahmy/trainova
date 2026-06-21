"use client";
import { Filter, Search, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import PlayerCard from "@/app/components/Head-coach/PlayerCard";
import { div } from "framer-motion/client";

// Filter Data
const positions = [
  "All",
  "GK",
  "CB",
  "RB",
  "LB",
  "CM",
  "DM",
  "AM",
  "RW",
  "LW",
  "ST",
];
const injuryStatus = [
  { label: "All", value: "all" },
  { label: "Injured", value: "injured" },
  { label: "Fit", value: "fit" },
  { label: "In Recovery", value: "recovery" },
];

const playersData = [
  {
    id: 1,
    number: 22,
    src: "/Alessandro Romano.png",
    name: "Marc-André ter Stegen",
    position: "GK",
    status: "Fit",
    rating: 8.5,
    age: 31,
    apps: 25,
    goals: 0,
    assists: 1,
    availability: "Available",
  },
  {
    id: 2,
    number: 22,

    src: "/Alessandro Romano.png",
    name: "Pau Cubarsí",
    position: "CB",
    status: "Fit",
    rating: 7.8,
    age: 17,
    apps: 12,
    goals: 0,
    assists: 0,
    availability: "Available",
  },
  {
    id: 3,
    number: 22,

    src: "/cr.jpg",
    name: "Ronaldo",
    position: "CM",
    status: "In Recovery",
    rating: 8.2,
    age: 19,
    apps: 15,
    goals: 2,
    assists: 3,
    availability: "Limited",
  },

  {
    id: 4,
    number: 22,

    src: "/Alessandro Romano.png",
    name: "Ferran Torres",
    position: "LW",
    status: "Injured",
    rating: 7.9,
    age: 23,
    apps: 19,
    goals: 7,
    assists: 2,
    availability: "Unavailable",
  },
];
export default function PlayersProfiles() {
  const [activePos, setActivePos] = useState("All");
  const [activeStatus, setActiveStatus] = useState("all");

  return (
    <div className="space-y-6  ">
      {/* Header Section */}
      <header className="space-y-4 bg-secondarybg  p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 >
              Players Profiles
            </h2>
            <p>
              View and manage player information, fitness, and injury status
              [cite: 193]
            </p>
          </div>

          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-lg">
            <Users size={18} className="text-blue-400" />
            <span className="text-sm font-semibold text-blue-400">
              10 players
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            placeholder="Search players by name..."
            className="w-full bg-[#111827] rounded-xl pl-12 pr-4 py-3 outline-none border border-slate-800 focus:border-blue-500/50 transition-all"
          />
        </div>
      </header>

      {/* Filters Section */}
      <div className="space-y-6 p-4">
<div className="space-y-6" >
          <div className="flex items-center gap-2 ">
          <Filter size={16} />
          <h3 className="text-sm font-medium uppercase tracking-wider">
            Filters
          </h3>
        </div>

        {/* Position Filter */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
            Position
          </h4>
          <div className="flex flex-wrap gap-2">
            {positions.map((pos) => (
              <button
                key={pos}
                onClick={() => setActivePos(pos)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium border transition-all",
                  activePos === pos
                    ? "bg-blue-600/20 border-blue-600 text-blue-400"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700",
                )}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* Injury Status Filter */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
            Injury Status
          </h4>
          <div className="flex flex-wrap gap-2">
            {injuryStatus.map((status) => (
              <button
                key={status.value}
                onClick={() => setActiveStatus(status.value)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium border transition-all",
                  activeStatus === status.value
                    ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700",
                )}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
</div>

        <div className="grid grid-cols-12 gap-4">
          {playersData.map((item) => {
            return (
              <div key={item.id} className="col-span-12 lg:col-span-6">
                <PlayerCard
                  number={item.number}
                  src={item.src}
                  name={item.name}
                  position={item.position}
                  status={item.status}
                  rating={item.rating}
                  age={item.age}
                  apps={item.apps}
                  goals={item.goals}
                  assists={item.assists}
                  availability={item.availability}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
