"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";

import { useTrainingSessions, useDeleteTrainingSession } from "@/features/fitness/hooks";
import TrainingSessionTable from "@/app/components/Fitness/TrainingSessionTable";
import { MotionPage, SkeletonTable } from "@/app/components/Motion/MotionComponents";
import type { TrainingSession, PlanState } from "@/features/fitness/types";

const stateFilter: { label: string; value: PlanState | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Draft", value: "Draft" },
  { label: "Active", value: "Active" },
  { label: "Suspended", value: "Suspended" },
];

export default function SessionsList() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [state, setState] = useState<PlanState | "All">("All");

  const { data: sessions, isLoading } = useTrainingSessions({
    ...(search ? { from: search, to: search } : {}),
  });
  const { mutate: deleteSession } = useDeleteTrainingSession();

  const filtered = sessions?.filter((s) => {
    if (state !== "All" && s.planState !== state) return false;
    if (search) {
      const q = search.toLowerCase();
      const nameMatch = s.sessionName.toLowerCase().includes(q);
      const placeMatch = s.place?.toLowerCase().includes(q);
      if (!nameMatch && !placeMatch) return false;
    }
    return true;
  }) ?? [];

  const handleView = useCallback(
    (s: TrainingSession) => router.push(`/fitness/sessions/${s.id}`),
    [router]
  );

  const handleEdit = useCallback(
    (s: TrainingSession) => router.push(`/fitness/sessions/${s.id}/edit`),
    [router]
  );

  const handleDelete = useCallback(
    (id: string) => {
      if (confirm("Delete this training session?")) {
        deleteSession(id);
      }
    },
    [deleteSession]
  );

  return (
    <MotionPage>
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1>Training Sessions</h1>
          <p className="text-muted-foreground">Schedule and manage football training sessions</p>
        </div>
        <button
          onClick={() => router.push("/fitness/sessions/create")}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Session</span>
        </button>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            placeholder="Search sessions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {stateFilter.map((f) => (
            <button
              key={f.label}
              onClick={() => setState(f.value)}
              className={state === f.value ? "badge badge-success" : "badge badge-secondary"}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <SkeletonTable rows={6} />
      ) : (
        <TrainingSessionTable
          sessions={filtered}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </MotionPage>
  );
}