type Props = {
  title: string;
  percent: number;
  sessions: string;
};

export default function WeeklyCard({ title, percent, sessions }: Props) {

  // لون النسبة فقط
  const getPercentColor = () => {
    if (percent >= 80) return "text-emerald-400 bg-emerald-500/15";
    if (percent >= 50) return "text-blue-400 bg-blue-500/15";
    if (percent >= 30) return "text-orange-400 bg-orange-500/15";
    return "text-gray-400 bg-gray-500/15";
  };

  return (
    <div className="bg-[#0E1A2B] border border-white/5 p-6 rounded-2xl space-y-4">

      {/* Top Row */}
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-gray-200">{title}</h3>

        <span className={`text-xs px-2 py-1 rounded-md ${getPercentColor()}`}>
          {percent}%
        </span>
      </div>

      {/* Progress (لون موحد ثابت زي الصورة) */}
      <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
        <div
          style={{ width: `${percent}%` }}
          className="bg-[#334155] h-2 rounded-full"
        />
      </div>

      {/* Bottom Row */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-400">5 Sessions</span>
        <span className="text-emerald-400 font-medium">
          {sessions}
        </span>
      </div>

    </div>
  );
}
