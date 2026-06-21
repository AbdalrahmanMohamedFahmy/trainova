"use client";
import { useMemo, useState } from "react";
import useGetPlayerInjury from "@/app/utils/hooks/medicalhooks/useGetPlayerInjury";
import useGetRecoveryPlanPhases from "@/app/utils/hooks/medicalhooks/useGetRecoveryPlanPhases";
import useCreateRecoveryPlanPhase from "@/app/utils/hooks/medicalhooks/useCreateRecoveryPlanPhase";
import useUpdateRecoveryPlanPhase from "@/app/utils/hooks/medicalhooks/useUpdateRecoveryPlanPhase";
import useDeleteRecoveryPlanPhase from "@/app/utils/hooks/medicalhooks/useDeleteRecoveryPlanPhase";
import { ProgressBar } from "@/app/components/ProgressBar";
import { cn } from "@/lib/utils";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

const statusStyle: Record<string, string> = {
  InHealing: "bg-warning/30 text-warning",
  InRecovery: "bg-info/12 text-info",
  Ended: "bg-success/12 text-success",
};

const severityStyle: Record<string, string> = {
  "1": "badge badge-info",
  "2": "badge badge-warning",
  "3": "badge badge-danger",
};

export default function RehabPrograms() {
  const { data: playerInjuries, isLoading } = useGetPlayerInjury();
  const createPhase = useCreateRecoveryPlanPhase();
  const updatePhase = useUpdateRecoveryPlanPhase();
  const deletePhase = useDeleteRecoveryPlanPhase();

  const [selectedPii, setSelectedPii] = useState<string | null>(null);
  const { data: phases } = useGetRecoveryPlanPhases(selectedPii ?? "");

  // Add/Edit modal state
  const [showForm, setShowForm] = useState(false);
  const [editingPhase, setEditingPhase] = useState<{ id?: string; name: string; description: string; durationInDays: number; activities: string }>({
    name: "", description: "", durationInDays: 7, activities: "",
  });

  const activeInjuries = useMemo(
    () => (playerInjuries ?? []).filter((pi) => pi.status !== "Ended"),
    [playerInjuries]
  );

  const selectedInjury = activeInjuries.find((pi) => pi.playerInjuryId === selectedPii);

  const resetForm = () => {
    setEditingPhase({ name: "", description: "", durationInDays: 7, activities: "" });
    setShowForm(false);
  };

  const handleSubmit = async () => {
    const activities = editingPhase.activities.split("\n").filter(Boolean);
    if (editingPhase.id) {
      await updatePhase.mutateAsync({ id: editingPhase.id, data: { name: editingPhase.name, description: editingPhase.description, durationInDays: editingPhase.durationInDays, activities } });
    } else if (selectedPii) {
      await createPhase.mutateAsync({ playerInjuryId: selectedPii, name: editingPhase.name, description: editingPhase.description, durationInDays: editingPhase.durationInDays, activities });
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <header>
        <h1>Rehab Programs</h1>
        <p>Recovery and rehabilitation phases for injured players</p>
      </header>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-5 space-y-3">
          <h4 className="text-muted-foreground">Active Injuries</h4>
          {isLoading ? (
            <div className="space-y-2">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="card animate-pulse h-20" />)}</div>
          ) : activeInjuries.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-muted-foreground">No active injuries requiring rehab</p>
            </div>
          ) : (
            activeInjuries.map((pi) => (
              <button
                key={pi.playerInjuryId}
                onClick={() => { setSelectedPii(pi.playerInjuryId); setShowForm(false); }}
                className={cn(
                  "card w-full text-left hover:border-primary/50 transition-colors space-y-2",
                  selectedPii === pi.playerInjuryId && "border-primary"
                )}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{pi.userFullName}</p>
                    <p className="text-sm text-muted-foreground">{pi.injuryName} — {pi.bodyPart}</p>
                  </div>
                  <span className={cn(severityStyle[pi.severtiyGrade] || "badge badge-secondary")}>
                    Grade {pi.severtiyGrade}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs", statusStyle[pi.status] || "")}>
                    {pi.status}
                  </span>
                  <span className="text-muted-foreground">Returns: {new Date(pi.expectedReturnDate).toLocaleDateString()}</span>
                </div>
                <ProgressBar value={Math.min((pi.recoveryPlanPhasesCount || 0) * 20, 100)} label="Recovery Progress" />
              </button>
            ))
          )}
        </div>

        <div className="col-span-12 lg:col-span-7 space-y-4">
          {!selectedInjury ? (
            <div className="card text-center py-12">
              <p className="text-muted-foreground">Select an injury to manage rehab phases</p>
            </div>
          ) : (
            <>
              <div className="card space-y-3">
                <header className="flex justify-between items-center">
                  <div>
                    <h4>{selectedInjury.userFullName} — Rehab Phases</h4>
                    <p className="text-sm text-muted-foreground">{selectedInjury.injuryName}</p>
                  </div>
                  <button onClick={() => { resetForm(); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-2">
                    <Plus size={14} /> Add Phase
                  </button>
                </header>
                <hr />
                {!phases || phases.length === 0 ? (
                  <p className="text-muted-foreground">No rehab phases defined yet</p>
                ) : (
                  <div className="space-y-3">
                    {phases.sort((a, b) => a.order - b.order).map((phase) => (
                      <div key={phase.id} className="card-glass p-4 space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">{phase.order}</span>
                            <div>
                              <h5 className="font-medium">{phase.name}</h5>
                              {phase.description && <p className="text-sm text-muted-foreground">{phase.description}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => { setEditingPhase({ id: phase.id, name: phase.name, description: phase.description, durationInDays: phase.durationInDays, activities: phase.activities.join("\n") }); setShowForm(true); }}
                              className="p-1 hover:text-primary transition-colors"><Pencil size={14} /></button>
                            <button onClick={() => deletePhase.mutate(phase.id)}
                              className="p-1 hover:text-danger transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{phase.durationInDays} days</span>
                          <span>{phase.status}</span>
                        </div>
                        {phase.activities.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {phase.activities.map((a, i) => (
                              <span key={i} className="badge badge-secondary text-xs">{a}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {showForm && (
                <div className="card space-y-4">
                  <header className="flex justify-between items-center">
                    <h4>{editingPhase.id ? "Edit Phase" : "New Phase"}</h4>
                    <button onClick={resetForm} className="p-1 hover:text-danger"><X size={16} /></button>
                  </header>
                  <hr />
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-muted-foreground">Phase Name</label>
                      <input className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none mt-1" value={editingPhase.name}
                        onChange={(e) => setEditingPhase({ ...editingPhase, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Description</label>
                      <textarea className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none mt-1" rows={2} value={editingPhase.description}
                        onChange={(e) => setEditingPhase({ ...editingPhase, description: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground">Duration (days)</label>
                        <input type="number" min={1} className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none mt-1" value={editingPhase.durationInDays}
                          onChange={(e) => setEditingPhase({ ...editingPhase, durationInDays: parseInt(e.target.value) || 7 })} />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Activities (one per line)</label>
                      <textarea className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none mt-1" rows={3} value={editingPhase.activities}
                        onChange={(e) => setEditingPhase({ ...editingPhase, activities: e.target.value })} />
                    </div>
                    <button onClick={handleSubmit} className="btn-primary flex items-center gap-2">
                      <Check size={14} /> {editingPhase.id ? "Update" : "Create"}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
