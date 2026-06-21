"use client";

import { useState, useCallback } from "react";
import { Plus } from "lucide-react";

import { useTrainingSessions, useCreateTrainingSession, useUpdateTrainingSession, useDeleteTrainingSession } from "@/features/fitness/hooks";
import TrainingPlanCard from "@/app/components/Fitness/TrainingPlanCard";
import TrainingPlanFormDialog from "@/app/components/Fitness/TrainingPlanFormDialog";
import type { TrainingSession, PlanState } from "@/app/types/fitnessTypes";

const stateFilter: { label: string; value: PlanState | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Draft", value: "Draft" },
  { label: "Active", value: "Active" },
  { label: "Suspended", value: "Suspended" },
];

export default function TrainingPlans() {
  const [filter, setFilter] = useState<PlanState | "All">("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<TrainingSession | null>(
    null
  );

  const { data: sessions, isLoading } = useTrainingSessions();
  const { mutate: createSession, isPending: isCreating } =
    useCreateTrainingSession();
  const { mutate: updateSession, isPending: isUpdating } =
    useUpdateTrainingSession();
  const { mutate: deleteSession } = useDeleteTrainingSession();

  const filtered =
    filter === "All"
      ? sessions
      : sessions?.filter((s) => s.planState === filter);

  const handleAdd = useCallback(() => {
    setEditingSession(null);
    setDialogOpen(true);
  }, []);

  const handleEdit = useCallback((session: TrainingSession) => {
    setEditingSession(session);
    setDialogOpen(true);
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      if (confirm("Are you sure you want to delete this session?")) {
        deleteSession(id);
      }
    },
    [deleteSession]
  );

  const handleSubmit = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (data: any) => {
      const payload = {
        sessionName: data.sessionName,
        place: data.place || null,
        planState: data.planState,
        willHappenAt: data.willHappenAt
          ? data.willHappenAt.toISOString()
          : null,
      };

      if (editingSession) {
        updateSession({
          id: editingSession.id,
          data: {
            ...payload,
            state: payload.planState,
          },
        });
      } else {
        createSession(payload);
      }
      setDialogOpen(false);
    },
    [editingSession, createSession, updateSession]
  );

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1>Training Plans</h1>
          <p>Schedule and manage training sessions</p>
        </div>
        <button
          onClick={handleAdd}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Session</span>
        </button>
      </header>

      <div className="flex gap-2 flex-wrap">
        {stateFilter.map((f) => (
          <button
            key={f.label}
            onClick={() => setFilter(f.value)}
            className={
              filter === f.value ? "badge badge-success" : "badge badge-secondary"
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      {isLoading && <p className="text-mutedtx">Loading sessions...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered?.map((s) => (
          <TrainingPlanCard
            key={s.id}
            session={s}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
        {filtered?.length === 0 && !isLoading && (
          <p className="text-mutedtx col-span-full">No sessions found.</p>
        )}
      </div>

      <TrainingPlanFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        session={editingSession}
        isSubmitting={isCreating || isUpdating}
      />
    </div>
  );
}
