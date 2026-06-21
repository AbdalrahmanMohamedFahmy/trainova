"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type {
  Exercise,
  ExerciseType,
  ExerciseCategory,
  ExerciseIntensity,
} from "@/app/types/fitnessTypes";
import { EquipmentRequired, MuscleGroup } from "@/app/types/fitnessTypes";
import {
  equipmentList,
  muscleGroupList,
} from "./fitnessHelpers";

const exerciseTypes: ExerciseType[] = [
  "Repetitions",
  "Duration",
  "Bodyweight",
  "Explosive",
];
const categories: ExerciseCategory[] = [
  "Strength",
  "Cardio",
  "Flexibility",
  "Balance",
  "Plyometric",
  "Functional",
];
const intensities: ExerciseIntensity[] = ["Low", "Med", "High", "Max"];

const exerciseSchema = z.object({
  name: z.string().min(1, "Name is required"),
  code: z.string().optional(),
  type: z.enum(["Repetitions", "Duration", "Bodyweight", "Explosive"]),
  category: z.enum([
    "Strength",
    "Cardio",
    "Flexibility",
    "Balance",
    "Plyometric",
    "Functional",
  ]),
  equipmentRequired: z.number(),
  targetMuscleGroups: z.number(),
  defaultIntensity: z.enum(["Low", "Med", "High", "Max"]),
  defaultSets: z.coerce.number().min(1, "At least 1 set"),
  defaultRepsOrDuration: z.string().optional(),
  defaultRestBetweenSetsSec: z.coerce.number().optional().nullable(),
  typicalLoad: z.string().optional(),
  recoveryTimeHours: z.coerce.number().optional().nullable(),
  description: z.string().optional(),
  contraindications: z.string().optional(),
});

type ExerciseFormData = z.infer<typeof exerciseSchema>;

interface ExerciseFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  exercise?: Exercise | null;
  isSubmitting?: boolean;
}

export default function ExerciseFormDialog({
  open,
  onClose,
  onSubmit,
  exercise,
  isSubmitting,
}: ExerciseFormDialogProps) {
  const isEdit = !!exercise;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ExerciseFormData>({
    resolver: zodResolver(exerciseSchema) as any,
    defaultValues: {
      name: "",
      type: "Repetitions",
      category: "Strength",
      equipmentRequired: 0,
      targetMuscleGroups: 0,
      defaultIntensity: "Med",
      defaultSets: 3,
      defaultRepsOrDuration: "",
      defaultRestBetweenSetsSec: null,
      typicalLoad: "",
      recoveryTimeHours: null,
      description: "",
      contraindications: "",
    },
  });

  useEffect(() => {
    if (exercise) {
      reset({
        name: exercise.name,
        type: exercise.type,
        category: exercise.category,
        equipmentRequired: exercise.equipmentRequired,
        targetMuscleGroups: exercise.targetMuscleGroups,
        defaultIntensity: exercise.defaultIntensity,
        defaultSets: exercise.defaultSets,
        defaultRepsOrDuration: exercise.defaultRepsOrDuration ?? "",
        defaultRestBetweenSetsSec: exercise.defaultRestBetweenSetsSec,
        typicalLoad: exercise.typicalLoad ?? "",
        recoveryTimeHours: exercise.recoveryTimeHours,
        description: exercise.description ?? "",
        contraindications: exercise.contraindications ?? "",
      });
    } else {
      reset();
    }
  }, [exercise, reset]);

  const selectedEquipment = watch("equipmentRequired");
  const selectedMuscles = watch("targetMuscleGroups");

  const toggleFlag = (
    current: number,
    flag: number
  ): number => {
    return (current & flag) !== 0 ? current & ~flag : current | flag;
  };

  const handleEquipToggle = (flag: number) => {
    setValue("equipmentRequired", toggleFlag(selectedEquipment, flag));
  };

  const handleMuscleToggle = (flag: number) => {
    setValue("targetMuscleGroups", toggleFlag(selectedMuscles, flag));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Exercise" : "Add Exercise"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the exercise details below."
              : "Fill in the details for the new exercise."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <label className="label">Name *</label>
              <input
                {...register("name")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                placeholder="Bench Press"
              />
              {errors.name && (
                <p className="text-xs text-danger">{errors.name.message}</p>
              )}
            </div>
        

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="label">Type *</label>
              <select {...register("type")} className="w-full px-3 py-2 rounded-xl bg-secondarybg border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm">
                {exerciseTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="label">Category *</label>
              <select {...register("category")} className="w-full px-3 py-2 rounded-xl bg-secondarybg border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm">
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="label">Intensity *</label>
              <select {...register("defaultIntensity")} className="w-full px-3 py-2 rounded-xl bg-secondarybg border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm">
                {intensities.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="label">Sets *</label>
              <input
                type="number"
                {...register("defaultSets")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                min={1}
              />
            </div>
            <div className="space-y-1">
              <label className="label">Reps / Duration</label>
              <input
                {...register("defaultRepsOrDuration")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                placeholder="10-12 reps"
              />
            </div>
            <div className="space-y-1">
              <label className="label">Rest (sec)</label>
              <input
                type="number"
                {...register("defaultRestBetweenSetsSec")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="label">Typical Load</label>
              <input
                {...register("typicalLoad")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                placeholder="100 kg"
              />
            </div>
            <div className="space-y-1">
              <label className="label">Recovery Time (hrs)</label>
              <input
                type="number"
                {...register("recoveryTimeHours")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="label">Equipment</label>
            <div className="grid grid-cols-4 gap-2">
              {equipmentList
                .filter((e) => e.value !== EquipmentRequired.None)
                .map((e) => {
                  const active =
                    (selectedEquipment & e.value) !== 0;
                  return (
                    <button
                      key={e.value}
                      type="button"
                      onClick={() => handleEquipToggle(e.value)}
                      className={`text-xs px-2 py-1 rounded-lg border transition ${
                        active
                          ? "bg-info/20 border-info text-info"
                          : "bg-white/5 border-border text-mutedtx"
                      }`}
                    >
                      {e.label}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="space-y-1">
            <label className="label">Target Muscle Groups</label>
            <div className="grid grid-cols-4 gap-2">
              {muscleGroupList
                .filter((m) => m.value !== MuscleGroup.None)
                .map((m) => {
                  const active =
                    (selectedMuscles & m.value) !== 0;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => handleMuscleToggle(m.value)}
                      className={`text-xs px-2 py-1 rounded-lg border transition ${
                        active
                          ? "bg-success/20 border-success text-success"
                          : "bg-white/5 border-border text-mutedtx"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="space-y-1">
            <label className="label">Description</label>
            <textarea
              {...register("description")}
              className="input w-full resize-none"
              rows={2}
              placeholder="Describe the exercise..."
            />
          </div>

          <div className="space-y-1">
            <label className="label">Contraindications</label>
            <textarea
              {...register("contraindications")}
              className="input w-full resize-none"
              rows={2}
              placeholder="Injuries or conditions to consider..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
            >
              {isSubmitting
                ? "Saving..."
                : isEdit
                ? "Update Exercise"
                : "Create Exercise"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
