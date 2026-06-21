"use client";

import { useState, useCallback } from "react";
import { Plus } from "lucide-react";

import useGetExercises from "@/app/utils/hooks/fitnesshooks/useGetExercises";
import useCreateExercise from "@/app/utils/hooks/fitnesshooks/useCreateExercise";
import useUpdateExercise from "@/app/utils/hooks/fitnesshooks/useUpdateExercise";
import useDeleteExercise from "@/app/utils/hooks/fitnesshooks/useDeleteExercise";
import ExerciseCard from "@/app/components/Fitness/ExerciseCard";
import ExerciseFormDialog from "@/app/components/Fitness/ExerciseFormDialog";
import type {
  Exercise,
  ExerciseCategory,
} from "@/app/types/fitnessTypes";

const categoryFilter: { label: string; value: ExerciseCategory | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Strength", value: "Strength" },
  { label: "Cardio", value: "Cardio" },
  { label: "Flexibility", value: "Flexibility" },
  { label: "Balance", value: "Balance" },
  { label: "Plyometric", value: "Plyometric" },
  { label: "Functional", value: "Functional" },
];
const positions = [
  { name: "GK", value: 1 },
  { name: "CB", value: 2 },
  { name: "LB", value: 4 },
  { name: "RB", value: 8 },
  { name: "CDM", value: 16 },
  { name: "CM", value: 32 },
  { name: "CAM", value: 64 },
  { name: "RW", value: 128 },
  { name: "LW", value: 256 },
  { name: "ST", value: 512 },
]

export default function ExerciseLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ExerciseCategory | "All">("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);

  const { data: exercises, isLoading } = useGetExercises(
    category !== "All" ? { ExerciseCatagory: category, Search: search || undefined } : { Search: search || undefined }
  );
  const { mutate: createExercise, isPending: isCreating } = useCreateExercise();
  const { mutate: updateExercise, isPending: isUpdating } = useUpdateExercise();
  const { mutate: deleteExercise } = useDeleteExercise();

  const handleAdd = useCallback(() => {
    setEditingExercise(null);
    setDialogOpen(true);
  }, []);

  const handleEdit = useCallback((exercise: Exercise) => {
    setEditingExercise(exercise);
    setDialogOpen(true);
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      if (confirm("Are you sure you want to delete this exercise?")) {
        deleteExercise(id);
      }
    },
    [deleteExercise]
  );

  const handleSubmit = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (data: any) => {
      if (editingExercise) {
        updateExercise({ id: editingExercise.id, data });
      } else {
        createExercise(data);
      }
      setDialogOpen(false);
    },
    [editingExercise, createExercise, updateExercise]
  );

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1>Exercise Library</h1>
          <p>Manage strength, cardio, flexibility, and more</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          <span>Add Exercise</span>
        </button>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            className="w-full px-4 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categoryFilter.map((f) => (
            <button
              key={f.label}
              onClick={() => setCategory(f.value)}
              className={
                category === f.value
                  ? "badge badge-success"
                  : "badge badge-secondary"
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <p className="text-mutedtx">Loading exercises...</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exercises?.map((ex) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
        {exercises?.length === 0 && !isLoading && (
          <p className="text-mutedtx col-span-full">No exercises found.</p>
        )}
      </div>

      <ExerciseFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        exercise={editingExercise}
        isSubmitting={isCreating || isUpdating}
      />
    </div>
  );
}
