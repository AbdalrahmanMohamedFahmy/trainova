"use client";

import { Pen, Trash, Dumbbell, Timer, Zap, Repeat } from "lucide-react";
import type { Exercise } from "@/app/types/fitnessTypes";
import {
  exerciseTypeLabel,
  exerciseCategoryLabel,
  exerciseIntensityLabel,
  equipmentLabels,
  muscleGroupLabels,
} from "./fitnessHelpers";

interface ExerciseCardProps {
  exercise: Exercise;
  onEdit: (exercise: Exercise) => void;
  onDelete: (id: string) => void;
}

export default function ExerciseCard({
  exercise,
  onEdit,
  onDelete,
}: ExerciseCardProps) {
  const typeIcon =
    exercise.type === "Duration" ? (
      <Timer className="h-4 w-4" />
    ) : exercise.type === "Repetitions" ? (
      <Repeat className="h-4 w-4" />
    ) : (
      <Zap className="h-4 w-4" />
    );

  return (
    <div className="card card-hover space-y-3">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-white">{exercise.name}</h3>
          {exercise.code && (
            <p className="text-xs text-mutedtx font-mono">{exercise.code}</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            className="text-info bg-info/12 p-2 rounded-xl hover:bg-info/28"
            onClick={() => onEdit(exercise)}
          >
            <Pen className="h-4 w-4" />
          </button>
          <button
            className="text-danger bg-danger/12 p-2 rounded-xl hover:bg-danger/28"
            onClick={() => onDelete(exercise.id)}
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="badge badge-info">{exerciseTypeLabel(exercise.type)}</span>
        <span className="badge badge-success">
          {exerciseCategoryLabel(exercise.category)}
        </span>
        <span className="badge badge-warning">
          {exerciseIntensityLabel(exercise.defaultIntensity)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2 text-secondarytx">
          <Dumbbell className="h-4 w-4 text-mutedtx" />
          <span>
            {exercise.defaultSets} × {exercise.defaultRepsOrDuration ?? "—"}
          </span>
        </div>
        {exercise.defaultRestBetweenSetsSec != null && (
          <div className="flex items-center gap-2 text-secondarytx">
            <Timer className="h-4 w-4 text-mutedtx" />
            <span>{exercise.defaultRestBetweenSetsSec}s rest</span>
          </div>
        )}
      </div>

      <div className="text-xs text-mutedtx space-y-1">
        <p>
          <span className="label">Equipment: </span>
          {equipmentLabels(exercise.equipmentRequired).join(", ") || "None"}
        </p>
        <p>
          <span className="label">Muscles: </span>
          {muscleGroupLabels(exercise.targetMuscleGroups).join(", ") || "—"}
        </p>
      </div>

      {exercise.description && (
        <p className="text-sm text-secondarytx line-clamp-2">
          {exercise.description}
        </p>
      )}
    </div>
  );
}
