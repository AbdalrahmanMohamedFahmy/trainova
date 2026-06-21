import SessionCard from "@/app/components/Head-coach/SessionCard";
import TemplateCard from "@/app/components/Head-coach/TemplateCard";
import WeeklyCard from "@/app/components/Head-coach/WeeklyCard";

export default function TrainingPlans() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Training Plans</h1>
          <p className="text-gray-400 text-sm">
            Manage and schedule training sessions
          </p>
        </div>

        <button className="bg-emerald-500 hover:bg-emerald-600 px-5 py-2 rounded-lg text-sm font-medium">
          + New Session
        </button>
      </div>

      {/* Search + Filters */}
      <div className="flex gap-4 bg-[#0F172B80] p-4 rounded-lg ">
        <input
          placeholder="Search training sessions..."
          className="flex-1 bg-[#1D293D] border border-white/10 rounded-lg px-4 py-2 text-sm outline-none"
        />
        <div className="flex flex-col">
          <label htmlFor="type" className="sr-only">
            Filter by type
          </label>

          <div className="flex gap-2 justify-between">
            <select
              id="type"
              className="bg-[#1D293D] border border-white/10 rounded-lg px-4 py-2 text-sm"
            >
              <option>All Types</option>
            </select>
            <select
              id="type"
              className="bg-[#1D293D] border border-white/10 rounded-lg px-4 py-2 text-sm"
            >
              <option>This week</option>
            </select>
          </div>
        </div>

        <div className="w-32 bg-white/10 rounded-lg" />
      </div>

      {/* Weekly Overview */}
      <div className="grid grid-cols-4 gap-6">
        <WeeklyCard title="Week 1" percent={100} sessions="5/5" />
        <WeeklyCard title="Week 2" percent={80} sessions="4/5" />
        <WeeklyCard title="Week 3" percent={60} sessions="3/5" />
        <WeeklyCard title="Week 4" percent={20} sessions="1/5" />
      </div>

      {/* Weekly Schedule */}
      <div className="bg-[#0F1B2D] rounded-2xl p-6 space-y-6 text-white">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Weekly Schedule</h2>

          <div className="flex items-center gap-4 text-sm text-gray-300">
            <button className="text-xl hover:text-white">‹</button>
            <span>Feb 10 - Feb 16, 2026</span>
            <button className="text-xl hover:text-white">›</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-4">
          {[
            {
              day: "Monday",
              events: ["Tactical Training", "Fitness Session", "Recovery"],
            },
            { day: "Tuesday", events: ["Technical Drills", "Video Analysis"] },
            {
              day: "Wednesday",
              events: ["Match Simulation", "Strength Training"],
            },
            {
              day: "Thursday",
              events: ["Recovery Session", "Tactical Review"],
            },
            { day: "Friday", events: ["Pre-Match Training", "Team Meeting"] },
            { day: "Saturday", events: ["Match Day"] },
            { day: "Sunday", events: ["Rest Day"] },
          ].map((d, i) => (
            <div
              key={i}
              className="bg-[#0F172A] p-4 rounded-xl space-y-2 text-sm border border-[#1E293B]"
            >
              <div className="font-medium text-white">{d.day}</div>

              {d.events.map((event, idx) => {
                let bgClass = "bg-blue-500/20 text-blue-400"; // default
                if (event === "Match Day")
                  bgClass = "bg-green-500/20 text-green-400";
                if (event === "Rest Day")
                  bgClass = "bg-gray-500/20 text-gray-400";

                return (
                  <div
                    key={idx}
                    className={`${bgClass} px-2 py-1 rounded text-xs w-fit`}
                  >
                    {event}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Sessions */}
      <div className="bg-[#0F1B2D] rounded-2xl p-6 space-y-6 text-white">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Today&apos;s Sessions</h2>
          <span className="text-sm text-gray-400">
            📅 Saturday, February 7, 2026
          </span>
        </div>

        <SessionCard
          title="Morning Tactical Training"
          status="Completed"
          time="09:00 - 11:00"
          players="25 Players"
          location="Main Pitch"
          coach="Coach Martinez"
          category="Tactical"
        />

        <SessionCard
          title="Strength & Conditioning"
          status="In Progress"
          time="14:00 - 15:30"
          players="28 Players"
          location="Gym"
          coach="Fitness Trainer Lopez"
          category="Fitness"
        />

        <SessionCard
          title="Video Analysis Session"
          status="Upcoming"
          time="16:00 - 17:00"
          players="15 Players"
          location="Media Room"
          coach="Assistant Coach Silva"
          category="Analysis"
        />
      </div>

      {/* Templates */}
      <div className="bg-[#0F1B2D] rounded-2xl p-6 space-y-6 text-white">
        <h2 className="text-lg font-semibold">Session Templates</h2>

        <div className="grid grid-cols-4 gap-6">
          <TemplateCard
            title="Passing & Movement"
            duration="90 min"
            intensity="Medium"
            exercises="8"
          />
          <TemplateCard
            title="Defensive Organization"
            duration="120 min"
            intensity="High"
            exercises="10"
          />
          <TemplateCard
            title="Set Piece Practice"
            duration="60 min"
            intensity="Low"
            exercises="6"
          />
          <TemplateCard
            title="High Intensity Interval"
            duration="45 min"
            intensity="High"
            exercises="5"
          />
        </div>
      </div>
    </div>
  );
}
