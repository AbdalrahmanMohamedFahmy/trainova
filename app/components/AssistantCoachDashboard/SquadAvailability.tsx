"use client";

interface SquadAvailabilityProps {
  totalPlayers: number;
  injuredCount: number;
  improvingCount: number;
  decliningCount: number;
}

export default function SquadAvailability({
  totalPlayers,
  injuredCount,
  decliningCount,
  improvingCount,
}: SquadAvailabilityProps) {
  const available = totalPlayers - injuredCount;

  return (
    <div className="bg-cardbg border border-borderc rounded-xl p-5">
      <div className="text-sm font-bold text-primarytx mb-4">Squad Availability</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-lg bg-secondarybg border border-borderc/50 text-center">
          <div className="text-2xl font-black text-primarytx">{totalPlayers}</div>
          <div className="text-[10px] text-mutedtx mt-0.5">Total Squad</div>
        </div>
        <div className="p-3.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15 text-center">
          <div className="text-2xl font-black text-emerald-400">{available}</div>
          <div className="text-[10px] text-mutedtx mt-0.5">Available</div>
        </div>
        <div className="p-3.5 rounded-lg bg-red-500/5 border border-red-500/15 text-center">
          <div className="text-2xl font-black text-red-400">{injuredCount}</div>
          <div className="text-[10px] text-mutedtx mt-0.5">Fatigue / Rest</div>
        </div>
        <div className="p-3.5 rounded-lg bg-blue-500/5 border border-blue-500/15 text-center">
          <div className="text-2xl font-black text-blue-400">{improvingCount}</div>
          <div className="text-[10px] text-mutedtx mt-0.5">Improving Form</div>
        </div>
      </div>
      {/* Bar */}
      <div className="mt-3 h-2 rounded-full bg-borderc overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-400"
          style={{ width: `${(available / Math.max(totalPlayers, 1)) * 100}%` }}
        />
      </div>
      <div className="text-[10px] text-mutedtx mt-1.5 flex justify-between">
        <span>{((available / Math.max(totalPlayers, 1)) * 100).toFixed(0)}% available</span>
        <span>{injuredCount} flagged</span>
      </div>
    </div>
  );
}
