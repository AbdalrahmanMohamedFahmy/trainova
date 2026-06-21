"use client";
import StatisticsCard from "@/app/components/StatisticsCard";
import { ProgressBar } from "@/app/components/ProgressBar";
import { Activity, Dumbbell, TrendingUp, Users, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function FitnessDashboard() {
  // Hardcoded realistic stats based on a 28-player roster
  const stats = [
    {
      id: 1, title: "Total Players", value: 28,
      change: "24 tested recently",
      icon: <Users />, iconColor: "text-blue-500", bgIconColor: "bg-blue-500/20",
    },
    {
      id: 2, title: "High Load", value: 4,
      change: "players at elevated risk",
      icon: <AlertTriangle />, iconColor: "text-red-500", bgIconColor: "bg-red-500/20",
    },
    {
      id: 3, title: "Normal Load", value: 18,
      change: "players in optimal range",
      icon: <Activity />, iconColor: "text-green-500", bgIconColor: "bg-green-500/20",
    },
    {
      id: 4, title: "Low Load", value: 6,
      change: "players below threshold",
      icon: <TrendingUp />, iconColor: "text-yellow-500", bgIconColor: "bg-yellow-500/20",
    },
  ];

  // Mock static data for the top 5 recent and upcoming training sessions
  const staticSessions = [
    { id: "1", sessionName: "Maximal Aerobic Speed (MAS) Interval", willHappenAt: "2026-06-18", place: "Pitch 1", planState: "Completed" },
    { id: "2", sessionName: "Lower Body Hypertrophy & Power", willHappenAt: "2026-06-17", place: "Main Gym", planState: "Completed" },
    { id: "3", sessionName: "Tactical Shape & High-Speed Running", willHappenAt: "2026-06-16", place: "Stadium Pitch", planState: "Completed" },
    { id: "4", sessionName: "Active Recovery & Mobility", willHappenAt: "2026-06-15", place: "Pool & Studio", planState: "Completed" },
    { id: "5", sessionName: "Match-Day Minus 2 (MD-2) Sharpness", willHappenAt: "2026-06-14", place: "Pitch 2", planState: "Completed" },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col lg:flex-row justify-between">
        <div>
          <h1>Fitness Dashboard</h1>
          <p>Squad fitness overview — monitor load, capacity, and test results</p>
        </div>
        <div className="actions space-x-4">
          <Link href="/fitness/squad-fitness" className="btn-secondary">Squad View</Link>
          <Link href="/fitness/exercise-library" className="btn-primary">Exercise Library</Link>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {stats.map((s) => (
          <div key={s.id} className="col-span-2">
            <StatisticsCard {...s} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8">
          <div className="card space-y-4">
            <header>
              <h4>Squad Fitness Averages</h4>
              <p>28 players</p>
            </header>
            <hr />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: "VO₂ Max", value: "54.2 ml/kg/min" },
                { label: "Yo-Yo L1", value: "1,240 m" },
                { label: "Sprint 10m", value: "1.68 s" },
                { label: "CMJ (Jump)", value: "42.5 cm" },
                { label: "RSI (Reactive Strength)", value: "2.15" },
                { label: "Fitness Score", value: "84 / 100" },
              ].map((m) => (
                <div key={m.label} className="card-glass p-3 text-center">
                  <p className="text-muted-foreground text-sm">{m.label}</p>
                  <p className="text-xl font-bold">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="card space-y-3">
            <header>
              <h4>Load Distribution</h4>
            </header>
            <hr />
            {/* Values calculated manually out of 28 total players */}
            <ProgressBar label="High Load" value={14.3} /> {/* 4 / 28 */}
            <ProgressBar label="Normal Load" value={64.3} /> {/* 18 / 28 */}
            <ProgressBar label="Low Load" value={21.4} /> {/* 6 / 28 */}
          </div>
        </div>
      </div>

      <div className="card space-y-4">
        <header className="flex justify-between items-center">
          <h4>Recent Training Sessions</h4>
          <Link href="/fitness/training-plans" className="badge badge-secondary">View All</Link>
        </header>
        <hr />
        <div className="grid gap-3">
          {staticSessions.map((s) => (
            <div key={s.id} className="card-glass p-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{s.sessionName}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(s.willHappenAt).toLocaleDateString()} · {s.place}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Dumbbell size={16} />
                <span className="badge badge-secondary">{s.planState}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}