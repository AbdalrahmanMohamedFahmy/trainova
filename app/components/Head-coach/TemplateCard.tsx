type Props = {
  title: string;
  duration: string;
  intensity: "Low" | "Medium" | "High";
  exercises: string;
};

export default function TemplateCard({
  title,
  duration,
  intensity,
  exercises,
}: Props) {
  const intensityStyles = {
    Low: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
    Medium: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
    High: "bg-red-500/20 text-red-400 border border-red-500/30",
  };

  return (
    <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-xl space-y-4">
      <h3 className="font-medium text-white">{title}</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-400">
          <span>Duration</span>
          <span className="text-white">{duration}</span>
        </div>

        <div className="flex justify-between items-center text-gray-400">
          <span>Intensity</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              intensityStyles[intensity]
            }`}
          >
            {intensity}
          </span>
        </div>

        <div className="flex justify-between text-gray-400">
          <span>Exercises</span>
          <span className="text-white">{exercises}</span>
        </div>
      </div>

      {/* Bottom light bar */}
      <div className="h-6 bg-gray-200 rounded-md" />
    </div>
  );
}
