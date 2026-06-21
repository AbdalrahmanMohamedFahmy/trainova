import CircularProgress from "@/app/components/CircularProgress";
import { cn } from "@/lib/utils";

type Attribute = {
  label: string;
  value: number;
};
type Props = {
  number: number;
  name: string;
  position: string;
  team: string;
  rating: number;
  dangerLevel: string|"CRITICAL" | "HIGH" | "MEDIUM";
  attributes: Attribute[];
  markingPriority: string;
  instructions: string;
};
export default function PlayerCard({
  number,
  name,
  position,
  team,
  rating,
  dangerLevel: _dangerLevel,
  attributes,
  markingPriority,
  instructions,
}: Props) {
  return (
    <div className={cn("analysis-card-base", "hover-glow-danger")}>
      {/* Header Section: Profile + Circular Progress */}
      <div className="flex items-center justify-between w-full">
        <div className="flex gap-4 items-center">
          {/* Player Image Placeholder */}
          <div className="h-16 w-16 bg-gradient-to-br from-rose-500/20 to-rose-500/5 rounded-full border border-rose-500/20 flex items-center justify-center overflow-hidden">
            <span className="text-rose-500 font-bold text-xl">{number}</span>{" "}
            {/* رقم القميص كمثال */}
          </div>

          <div>
            <h3 className=" font-bold text-lg group-hover:text-rose-400 transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                {position}
              </span>
              <span className="text-secondarytx opacity-60">{team}</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <CircularProgress
            size={70}
            value={rating}
            color="text-rose-500"
            strokeWidth={6}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center"></div>
        </div>
      </div>

      {/* Stats Grid: Key Attributes */}
      <div className="space-y-3 bg-black/20 p-4 rounded-xl border border-white/5">
        <h4 className="tactical-label">Key Attributes</h4>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          {attributes.map((stat, i) => (
            <div key={i} className="stat-row">
              <p className="text-sm text-secondarytx">{stat.label}</p>
              <p className="text-sm  font-mono font-bold">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tactical Instructions: Marking Priority */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
          <h4 className="text-[11px] text-rose-500 font-bold uppercase tracking-[0.1em]">
            {markingPriority}
          </h4>
        </div>
        <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl">
          <p className="text-sm /80 leading-relaxed italic">
            {instructions}{" "}
          </p>
        </div>
      </div>
    </div>
  );
}
