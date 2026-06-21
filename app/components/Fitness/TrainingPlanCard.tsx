"use client";

import { Pen, Trash, Calendar, MapPin } from "lucide-react";
import type { TrainingSession } from "@/app/types/fitnessTypes";
import useGetSessionExercises from "@/app/utils/hooks/fitnesshooks/useGetSessionExercises";

const planStateColors: Record<string, string> = {
  Draft: "badge badge-secondary",
  Active: "badge badge-success",
  Suspended: "badge badge-warning",
};

interface TrainingPlanCardProps {
  session: TrainingSession;
  onEdit: (session: TrainingSession) => void;
  onDelete: (id: string) => void;
}

function SessionExerciseCount({ sessionId }: { sessionId: string }) {
  const { data: exercises } = useGetSessionExercises(sessionId);
  return <span>{exercises?.length ?? 0} exercises</span>;
}

export default function TrainingPlanCard({
  session,
  onEdit,
  onDelete,
}: TrainingPlanCardProps) {
  const stateBadge = planStateColors[session.planState] ?? "badge badge-secondary";

  return (
    <div className="card card-hover space-y-3">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-white">{session.sessionName}</h3>
        </div>
        <div className="flex gap-2">
          <button
            className="text-info bg-info/12 p-2 rounded-xl hover:bg-info/28"
            onClick={() => onEdit(session)}
          >
            <Pen className="h-4 w-4" />
          </button>
          <button
            className="text-danger bg-danger/12 p-2 rounded-xl hover:bg-danger/28"
            onClick={() => onDelete(session.id)}
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className={stateBadge}>{session.planState}</span>
        <SessionExerciseCount sessionId={session.id} />
      </div>

      <div className="text-sm text-secondarytx space-y-1">
        {session.place && (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-mutedtx" />
            <span>{session.place}</span>
          </div>
        )}
        {session.willHappenAt && (
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-mutedtx" />
            <span>{new Date(session.willHappenAt).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
