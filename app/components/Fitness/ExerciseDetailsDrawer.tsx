"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import type { Exercise } from "@/app/types/fitnessTypes";
import { equipmentLabels, muscleGroupLabels } from "./fitnessHelpers";
import ExerciseAnalytics from "./ExerciseAnalytics";

interface ExerciseDetailsDrawerProps {
  exercise: Exercise | null;
  open: boolean;
  onClose: () => void;
}

export default function ExerciseDetailsDrawer({
  exercise,
  open,
  onClose,
}: ExerciseDetailsDrawerProps) {
  if (!exercise) return null;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl">{exercise.name}</SheetTitle>
          {exercise.code && (
            <SheetDescription className="font-mono text-xs">
              {exercise.code}
            </SheetDescription>
          )}
        </SheetHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="badge badge-info">{exercise.type}</span>
            <span className="badge badge-success">{exercise.category}</span>
            <span
              className={`badge ${
                exercise.defaultIntensity === "Max"
                  ? "badge-danger"
                  : exercise.defaultIntensity === "High"
                  ? "badge-warning"
                  : exercise.defaultIntensity === "Med"
                  ? "badge-info"
                  : "badge-secondary"
              }`}
            >
              {exercise.defaultIntensity}
            </span>
          </div>

          {exercise.description && (
            <div>
              <h5 className="text-sm font-semibold text-muted-foreground mb-1">
                Description
              </h5>
              <p className="text-sm">{exercise.description}</p>
            </div>
          )}

          {exercise.contraindications && (
            <div>
              <h5 className="text-sm font-semibold text-muted-foreground mb-1">
                Contraindications
              </h5>
              <p className="text-sm text-danger">{exercise.contraindications}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h5 className="text-xs font-semibold text-muted-foreground mb-1">
                Target Muscles
              </h5>
              <div className="flex flex-wrap gap-1">
                {muscleGroupLabels(exercise.targetMuscleGroups).map((m) => (
                  <span key={m} className="badge badge-secondary text-[10px]">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-muted-foreground mb-1">
                Equipment
              </h5>
              <div className="flex flex-wrap gap-1">
                {equipmentLabels(exercise.equipmentRequired).map((e) => (
                  <span key={e} className="badge badge-secondary text-[10px]">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="card-glass p-3">
              <p className="text-muted-foreground text-xs">Default Sets</p>
              <p className="font-semibold">{exercise.defaultSets}</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-muted-foreground text-xs">Reps / Duration</p>
              <p className="font-semibold">
                {exercise.defaultRepsOrDuration ?? "—"}
              </p>
            </div>
            <div className="card-glass p-3">
              <p className="text-muted-foreground text-xs">Rest Between Sets</p>
              <p className="font-semibold">
                {exercise.defaultRestBetweenSetsSec != null
                  ? `${exercise.defaultRestBetweenSetsSec}s`
                  : "—"}
              </p>
            </div>
            <div className="card-glass p-3">
              <p className="text-muted-foreground text-xs">Typical Load</p>
              <p className="font-semibold">{exercise.typicalLoad ?? "—"}</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-muted-foreground text-xs">Recovery Time</p>
              <p className="font-semibold">
                {exercise.recoveryTimeHours != null
                  ? `${exercise.recoveryTimeHours}h`
                  : "—"}
              </p>
            </div>
          </div>

          <ExerciseAnalytics exerciseId={exercise.id} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
