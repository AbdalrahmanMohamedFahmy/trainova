type Props = {
  title: string;
  status: "Completed" | "In Progress" | "Upcoming";
  time: string;
  players: string;
  location: string;
  coach: string;
  category: string;
};

export default function SessionCard({
  title,
  status,
  time,
  players,
  location,
  coach,
  category,
}: Props) {
  const statusStyles = {
    Completed: "bg-emerald-500/20 text-emerald-400",
    "In Progress": "bg-blue-500/20 text-blue-400",
    Upcoming: "bg-amber-500/20 text-amber-400",
  };

  const categoryStyles = {
    Tactical: "bg-purple-500/20 text-purple-400",
    Fitness: "bg-pink-500/20 text-pink-400",
    Analysis: "bg-indigo-500/20 text-indigo-400",
  };

  return (
    <div className="bg-[#0C1626] p-5 rounded-xl border border-[#1E293B] flex justify-between">
      {/* Left */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <h3 className="font-medium text-white">{title}</h3>
          <span
            className={`text-xs px-2 py-1 rounded ${statusStyles[status]}`}
          >
            {status}
          </span>
        </div>

        <div className="flex gap-6 text-sm text-gray-400">
          <span>🕒 {time}</span>
          <span>👥 {players}</span>
          <span>📍 {location}</span>
        </div>

        <p className="text-xs text-gray-500">Coach: {coach}</p>
      </div>

      {/* Right */}
      <div className="flex flex-col justify-between items-end">
        <span
          className={`text-xs px-2 py-1 rounded ${
            categoryStyles[category as keyof typeof categoryStyles]
          }`}
        >
          {category}
        </span>

        <div className="flex gap-4 text-sm">
          <span className="text-blue-400 cursor-pointer hover:underline">
            View Details
          </span>
          <span className="text-emerald-400 cursor-pointer hover:underline">
            Edit
          </span>
        </div>
      </div>
    </div>
  );
}
