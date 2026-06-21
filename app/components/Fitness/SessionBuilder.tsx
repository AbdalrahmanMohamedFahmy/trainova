"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Pen, Save, BarChart3, PieChart } from "lucide-react";
import type { TrainingSession, FitnessSessionExercise, ExerciseIntensity } from "@/features/fitness/types";
import { useSessionExercises, useCreateSessionExercise, useUpdateSessionExercise, useDeleteSessionExercise, useExercises } from "@/features/fitness/hooks";

interface SessionBuilderProps {
  session: TrainingSession;
}

const INTENSITIES: ExerciseIntensity[] = ["Low", "Med", "High", "Max"];

export default function SessionBuilder({ session }: SessionBuilderProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [editingExercise, setEditingExercise] = useState<FitnessSessionExercise | null>(null);
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const [newIntensity, setNewIntensity] = useState<ExerciseIntensity>("Med");
  const [newSets, setNewSets] = useState(3);
  const [newReps, setNewReps] = useState("10");
  const [newRounds, setNewRounds] = useState(1);
  const [newActiveTime, setNewActiveTime] = useState("");
  const [newRestTime, setNewRestTime] = useState("");
  const [newLoadDetails, setNewLoadDetails] = useState("");

  const { data: sessionExercises, isLoading } = useSessionExercises(session.id);
  const { data: allExercises } = useExercises();
  const { mutate: addExercise, isPending: isAdding } = useCreateSessionExercise();
  const { mutate: updateExercise } = useUpdateSessionExercise();
  const { mutate: deleteExercise } = useDeleteSessionExercise();

  const exerciseMap = useMemo(() => {
    const map = new Map<string, string>();
    allExercises?.forEach((ex) => map.set(ex.id, ex.name));
    return map;
  }, [allExercises]);

  const exerciseCategories = useMemo(() => {
    const map = new Map<string, string>();
    allExercises?.forEach((ex) => map.set(ex.id, ex.category));
    return map;
  }, [allExercises]);

  const filteredExercises = useMemo(
    () => allExercises?.filter((ex) => !sessionExercises?.some((se) => se.exerciseId === ex.id)) ?? [],
    [allExercises, sessionExercises]
  );

  const openAddPicker = () => {
    setEditingExercise(null);
    setSelectedExerciseId("");
    setNewIntensity("Med");
    setNewSets(3);
    setNewReps("10");
    setNewRounds(1);
    setNewActiveTime("");
    setNewRestTime("");
    setNewLoadDetails("");
    setShowPicker(true);
  };

  const handleEdit = (se: FitnessSessionExercise) => {
    setEditingExercise(se);
    setSelectedExerciseId(se.exerciseId);
    setNewIntensity(se.intensity);
    setNewSets(se.sets ?? 3);
    setNewReps(se.repsOrDuration ?? "10");
    setNewRounds(se.rounds ?? 1);
    setNewActiveTime(se.activeTimeSec != null ? String(se.activeTimeSec) : "");
    setNewRestTime(se.restTimeSec != null ? String(se.restTimeSec) : "");
    setNewLoadDetails(se.loadDetails ?? "");
    setShowPicker(true);
  };

  const handleSubmit = () => {
    if (!selectedExerciseId) return;

    if (editingExercise) {
      updateExercise({
        id: editingExercise.id,
        sessionId: session.id,
        data: {
          intensity: newIntensity,
          sets: newSets,
          repsOrDuration: newReps || null,
          rounds: newRounds,
          activeTimeSec: newActiveTime ? parseInt(newActiveTime) : null,
          restTimeSec: newRestTime ? parseInt(newRestTime) : null,
          loadDetails: newLoadDetails || null,
        },
      });
    } else {
      addExercise({
        sessionId: session.id,
        exerciseId: selectedExerciseId,
        intensity: newIntensity,
        sets: newSets,
        repsOrDuration: newReps || null,
        rounds: newRounds,
        activeTimeSec: newActiveTime ? parseInt(newActiveTime) : null,
        restTimeSec: newRestTime ? parseInt(newRestTime) : null,
        loadDetails: newLoadDetails || null,
      });
    }

    setShowPicker(false);
    setEditingExercise(null);
    setSelectedExerciseId("");
  };

  const handleDelete = (id: string) => {
    if (confirm("Remove this exercise from the session?")) {
      deleteExercise({ id, sessionId: session.id });
    }
  };

  const estimatedVolume = useMemo(() => {
    if (!sessionExercises?.length) return 0;
    return sessionExercises.reduce((sum, se) => {
      const sets = se.sets ?? 0;
      const reps = parseInt(se.repsOrDuration ?? "0") || 0;
      const rounds = se.rounds ?? 1;
      return sum + sets * reps * rounds;
    }, 0);
  }, [sessionExercises]);

  const exerciseDistribution = useMemo(() => {
    if (!sessionExercises?.length) return [];
    const counts: Record<string, number> = {};
    for (const se of sessionExercises) {
      const cat = exerciseCategories.get(se.exerciseId) ?? "Other";
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    const total = sessionExercises.length;
    return Object.entries(counts)
      .map(([category, count]) => ({
        category,
        count,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  }, [sessionExercises, exerciseCategories]);

  const totalActiveTime = useMemo(
    () => sessionExercises?.reduce((sum, se) => sum + (se.activeTimeSec ?? 0), 0) ?? 0,
    [sessionExercises]
  );

  const totalRestTime = useMemo(
    () => sessionExercises?.reduce((sum, se) => sum + (se.restTimeSec ?? 0), 0) ?? 0,
    [sessionExercises]
  );

  const avgIntensity = useMemo(() => {
    if (!sessionExercises?.length) return 0;
    const map: Record<string, number> = { Low: 1, Med: 2, High: 3, Max: 4 };
    const sum = sessionExercises.reduce((s, se) => s + (map[se.intensity] ?? 0), 0);
    return sum / sessionExercises.length;
  }, [sessionExercises]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        <div className="card space-y-4">
          <header className="flex justify-between items-center">
            <h4>Exercise Blocks</h4>
            <button
              onClick={openAddPicker}
              className="btn-primary text-sm flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Exercise
            </button>
          </header>
          <hr />

          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse h-20 rounded-lg bg-white/5" />
              ))}
            </div>
          ) : !sessionExercises?.length ? (
            <p className="text-muted-foreground text-sm py-8 text-center">
              No exercises added yet. Click "Add Exercise" to build this session.
            </p>
          ) : (
            <div className="space-y-3">
              {sessionExercises
                .sort((a, b) => a.order - b.order)
                .map((se, i) => (
                  <motion.div
                    key={se.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.2 } }}
                    className="card-glass p-4 space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">
                          {se.exerciseName ?? exerciseMap.get(se.exerciseId) ?? "Unknown"}
                        </p>
                        <div className="flex gap-2 mt-1">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full ${
                              se.intensity === "Max"
                                ? "bg-danger/10 text-danger"
                                : se.intensity === "High"
                                ? "bg-warning/10 text-warning"
                                : se.intensity === "Med"
                                ? "bg-info/10 text-info"
                                : "bg-muted/10 text-muted-foreground"
                            }`}
                          >
                            {se.intensity}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(se)}
                          className="p-1.5 rounded-lg hover:bg-info/10 text-info transition-colors"
                          title="Edit"
                        >
                          <Pen className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(se.id)}
                          className="p-1.5 rounded-lg hover:bg-danger/10 text-danger transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      {se.sets != null && <span>Sets: {se.sets}</span>}
                      {se.repsOrDuration && <span>Reps: {se.repsOrDuration}</span>}
                      {se.rounds != null && se.rounds > 1 && <span>Rounds: {se.rounds}</span>}
                      {se.activeTimeSec != null && <span>Active: {se.activeTimeSec}s</span>}
                      {se.restTimeSec != null && <span>Rest: {se.restTimeSec}s</span>}
                      {se.loadDetails && <span>Load: {se.loadDetails}</span>}
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </div>

        {showPicker && (
          <div className="card space-y-4">
            <header className="flex justify-between items-center">
              <h4>{editingExercise ? "Edit Exercise" : "Add Exercise from Library"}</h4>
              <button
                onClick={() => { setShowPicker(false); setEditingExercise(null); }}
                className="text-muted-foreground hover:text-primarytx text-sm"
              >
                Cancel
              </button>
            </header>
            <hr />
            <div className="space-y-3">
              {!editingExercise && (
                <div>
                  <label className="text-sm text-muted-foreground">Exercise</label>
                  <select
                    className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none mt-1"
                    value={selectedExerciseId}
                    onChange={(e) => setSelectedExerciseId(e.target.value)}
                  >
                    <option value="">Select an exercise...</option>
                    {filteredExercises.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name} — {ex.category}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground">Intensity</label>
                  <select
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newIntensity}
                    onChange={(e) => setNewIntensity(e.target.value as ExerciseIntensity)}
                  >
                    {INTENSITIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Sets</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newSets}
                    onChange={(e) => setNewSets(parseInt(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Reps</label>
                  <input
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newReps}
                    onChange={(e) => setNewReps(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Rounds</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newRounds}
                    onChange={(e) => setNewRounds(parseInt(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Active (sec)</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newActiveTime}
                    onChange={(e) => setNewActiveTime(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Rest (sec)</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                    value={newRestTime}
                    onChange={(e) => setNewRestTime(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Load Details</label>
                <input
                  className="w-full bg-white/10 text-white px-2 py-1.5 rounded-md outline-none mt-1 text-sm"
                  value={newLoadDetails}
                  onChange={(e) => setNewLoadDetails(e.target.value)}
                  placeholder="e.g. 80% 1RM, bodyweight..."
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={(!editingExercise && !selectedExerciseId) || isAdding}
                className="btn-primary text-sm flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                {isAdding ? "Saving..." : editingExercise ? "Update Exercise" : "Add to Session"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="card space-y-3">
          <header className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-info" />
            <h4>Session Analytics</h4>
          </header>
          <hr />
          <div className="space-y-3">
            <div className="card-glass p-3">
              <p className="text-xs text-muted-foreground">Exercises</p>
              <p className="text-xl font-bold">{sessionExercises?.length ?? 0}</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-xs text-muted-foreground">Est. Volume</p>
              <p className="text-xl font-bold">{estimatedVolume.toLocaleString()}</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-xs text-muted-foreground">Avg Intensity</p>
              <p className="text-xl font-bold">{avgIntensity.toFixed(1)}/4</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-xs text-muted-foreground">Total Active Time</p>
              <p className="text-xl font-bold">{Math.round(totalActiveTime / 60)}m</p>
            </div>
            <div className="card-glass p-3">
              <p className="text-xs text-muted-foreground">Total Rest Time</p>
              <p className="text-xl font-bold">{Math.round(totalRestTime / 60)}m</p>
            </div>
          </div>
        </div>

        {exerciseDistribution.length > 0 && (
          <div className="card space-y-3">
            <header className="flex items-center gap-2">
              <PieChart className="h-4 w-4 text-info" />
              <h4>Exercise Distribution</h4>
            </header>
            <hr />
            <div className="space-y-2">
              {exerciseDistribution.map((d) => (
                <div key={d.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{d.category}</span>
                    <span className="text-muted-foreground">
                      {d.count} ({d.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-info transition-all"
                      style={{ width: `${d.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}