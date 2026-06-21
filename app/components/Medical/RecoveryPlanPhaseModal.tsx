"use client";

import { useState } from "react";
import useGetRecoveryPlanPhases from "@/app/utils/hooks/medicalhooks/useGetRecoveryPlanPhases";
import useCreateRecoveryPlanPhase from "@/app/utils/hooks/medicalhooks/useCreateRecoveryPlanPhase";
import useDeleteRecoveryPlanPhase from "@/app/utils/hooks/medicalhooks/useDeleteRecoveryPlanPhase";
import { X, Plus, Trash2, MoveUp, MoveDown } from "lucide-react";

interface Props {
  playerInjuryId: string;
  playerName: string;
  open: boolean;
  onClose: () => void;
}

export default function RecoveryPlanPhaseModal({
  playerInjuryId,
  playerName,
  open,
  onClose,
}: Props) {
  const { data: phases, isLoading } = useGetRecoveryPlanPhases(playerInjuryId);
  const { mutate: createPhase } = useCreateRecoveryPlanPhase();
  const { mutate: deletePhase } = useDeleteRecoveryPlanPhase();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [durationInDays, setDurationInDays] = useState(1);
  const [activitiesInput, setActivitiesInput] = useState("");

  if (!open) return null;

  const handleAdd = () => {
    if (!name.trim()) return;
    createPhase(
      {
        playerInjuryId,
        name: name.trim(),
        description: description.trim(),
        durationInDays,
        activities: activitiesInput
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean),
      },
      {
        onSuccess: () => {
          setShowForm(false);
          setName("");
          setDescription("");
          setDurationInDays(1);
          setActivitiesInput("");
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#0f172a] border border-gray-700 rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Recovery Phases</h3>
            <p className="text-sm text-muted-foreground">{playerName}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg">
            <X size={18} />
          </button>
        </div>

        <hr className="border-gray-700" />

        {/* Existing phases */}
        {isLoading && <p className="text-sm text-muted-foreground">Loading phases...</p>}

        <div className="space-y-3">
          {!isLoading && Array.isArray(phases) && phases.length === 0 && (
            <p className="text-sm text-muted-foreground">No recovery phases yet. Add one below.</p>
          )}
          {Array.isArray(phases) && [...phases]
            .sort((a, b) => a.order - b.order)
            .map((phase) => (
              <div
                key={phase.id}
                className="card-glass p-4 flex items-start justify-between gap-3"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-secondary">#{phase.order}</span>
                    <span className="font-medium">{phase.name}</span>
                    <span className="text-xs text-muted-foreground">
                      ({phase.durationInDays}d)
                    </span>
                  </div>
                  {phase.description && (
                    <p className="text-xs text-muted-foreground">{phase.description}</p>
                  )}
                  {Array.isArray(phase.activities) && phase.activities.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {phase.activities.map((act, i) => (
                        <span key={i} className="badge badge-secondary text-xs">
                          {act}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => deletePhase(phase.id)}
                  className="p-1.5 text-danger hover:bg-danger/12 rounded-lg shrink-0"
                  title="Delete phase"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
        </div>

        {/* Add form toggle */}
        {!showForm ? (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            Add Phase
          </button>
        ) : (
          <div className="card space-y-4 p-4">
            <h4 className="font-medium text-sm">New Recovery Phase</h4>

            <div>
              <label className="block text-xs mb-1">Phase Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input w-full"
                placeholder="e.g. Immobilization"
              />
            </div>

            <div>
              <label className="block text-xs mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input w-full resize-none"
                rows={2}
                placeholder="Phase details..."
              />
            </div>

            <div>
              <label className="block text-xs mb-1">Duration (days)</label>
              <input
                type="number"
                min={1}
                value={durationInDays}
                onChange={(e) => setDurationInDays(Number(e.target.value))}
                className="input w-full"
              />
            </div>

            <div>
              <label className="block text-xs mb-1">
                Activities (comma separated)
              </label>
              <input
                value={activitiesInput}
                onChange={(e) => setActivitiesInput(e.target.value)}
                className="input w-full"
                placeholder="Rest, Ice, Compression"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="btn-primary flex-1"
              >
                Save Phase
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
