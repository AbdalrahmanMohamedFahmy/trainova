import type { CoachingPriority } from "@/app/types/assistantCoachingTypes";
import { cn } from "@/lib/utils";

type Props = {
  priority: CoachingPriority;
};

const priorityColor = {
  high: "border-danger/30 bg-danger/5",
  medium: "border-warning/30 bg-warning/5",
  low: "border-info/30 bg-info/5",
} as const;

const priorityLabel = {
  high: "High Priority",
  medium: "Medium Priority",
  low: "Low Priority",
} as const;

export default function CoachingPriorityCard({ priority }: Props) {
  return (
    <div className={cn("rounded-xl border p-4 space-y-2", priorityColor[priority.priority])}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-mutedtx">
          {priority.category}
        </span>
        <span className="rounded-full bg-activebg px-2 py-0.5 text-[10px] font-bold uppercase text-activetx">
          {priorityLabel[priority.priority]}
        </span>
      </div>
      <p className="text-sm font-medium text-primarytx">{priority.insight}</p>
      {priority.metric && (
        <div className="flex items-center gap-2 text-xs text-mutedtx">
          <span>{priority.metric}:</span>
          <span className="font-semibold text-primarytx">
            {priority.current_value?.toFixed(2)}
          </span>
          {priority.target_value && (
            <>
              <span>→</span>
              <span className="font-semibold text-success">
                {priority.target_value.toFixed(2)}
              </span>
            </>
          )}
        </div>
      )}
      {priority.suggestion && (
        <p className="text-xs text-mutedtx italic">{priority.suggestion}</p>
      )}
    </div>
  );
}
