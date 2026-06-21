"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Dumbbell, Timer, RotateCw } from "lucide-react";
import useGetExercises from "@/app/utils/hooks/fitnesshooks/useGetExercises";
import {
  exerciseTypeLabel,
  exerciseCategoryLabel,
  exerciseIntensityLabel,
  equipmentLabels,
  muscleGroupLabels,
} from "@/app/components/Fitness/fitnessHelpers";

export default function ExerciseDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: exercises, isLoading } = useGetExercises();
  const exercise = exercises?.find((ex) => ex.id === id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <header className="flex items-center gap-4">
          <div className="p-2 rounded-xl"><ArrowLeft className="h-5 w-5 opacity-0" /></div>
          <div className="flex-1">
            <div className="h-7 bg-white/10 rounded w-48 animate-pulse" />
            <div className="h-4 bg-white/10 rounded w-24 mt-2 animate-pulse" />
          </div>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="card space-y-4">
              <div className="h-5 bg-white/10 rounded w-32 animate-pulse" />
              <hr />
              <div className="grid grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="card-glass p-3 text-center h-16 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="space-y-6">
        <header className="flex items-center gap-4">
          <button onClick={() => router.push("/fitness/exercise-library")} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1>Exercise Not Found</h1>
            <p className="text-muted-foreground">The exercise you are looking for does not exist.</p>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center gap-4">
        <button onClick={() => router.push("/fitness/exercise-library")} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <h1>{exercise.name}</h1>
          
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="card space-y-4">
            <header><h4>Basic Information</h4></header>
            <hr />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Type</p>
                <p className="font-semibold">{exerciseTypeLabel(exercise.type)}</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Category</p>
                <p className="font-semibold">{exerciseCategoryLabel(exercise.category)}</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Intensity</p>
                <p className="font-semibold">{exerciseIntensityLabel(exercise.defaultIntensity)}</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Recovery</p>
                <p className="font-semibold">{exercise.recoveryTimeHours ? `${exercise.recoveryTimeHours}h` : "—"}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Sets</p>
                <p className="font-semibold">{exercise.defaultSets}</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Reps / Duration</p>
                <p className="font-semibold">{exercise.defaultRepsOrDuration ?? "—"}</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="text-xs text-muted-foreground">Rest Between Sets</p>
                <p className="font-semibold">{exercise.defaultRestBetweenSetsSec ? `${exercise.defaultRestBetweenSetsSec}s` : "—"}</p>
              </div>
            </div>
          </div>

          {exercise.description && (
            <div className="card space-y-3">
              <header><h4>Description</h4></header>
              <hr />
              <p className="text-sm text-secondarytx">{exercise.description}</p>
            </div>
          )}

          {exercise.contraindications && (
            <div className="card space-y-3 border-danger/30">
              <header><h4 className="text-danger">Contraindications</h4></header>
              <hr />
              <p className="text-sm text-danger/80">{exercise.contraindications}</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card space-y-3">
            <header><h4>Equipment</h4></header>
            <hr />
            <div className="flex flex-wrap gap-2">
              {equipmentLabels(exercise.equipmentRequired).map((eq) => (
                <span key={eq} className="badge badge-info">{eq}</span>
              ))}
            </div>
          </div>

          <div className="card space-y-3">
            <header><h4>Target Muscles</h4></header>
            <hr />
            <div className="flex flex-wrap gap-2">
              {muscleGroupLabels(exercise.targetMuscleGroups).map((m) => (
                <span key={m} className="badge badge-success">{m}</span>
              ))}
            </div>
          </div>

          {exercise.typicalLoad && (
            <div className="card space-y-3">
              <header><h4>Typical Load</h4></header>
              <hr />
              <p className="text-lg font-bold">{exercise.typicalLoad}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
