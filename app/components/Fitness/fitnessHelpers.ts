import type {
  ExerciseType,
  ExerciseCategory,
  ExerciseIntensity,
} from "@/app/types/fitnessTypes";
import { EquipmentRequired, MuscleGroup } from "@/app/types/fitnessTypes";

export const exerciseTypeLabel = (t: ExerciseType): string => {
  const map: Record<ExerciseType, string> = {
    Repetitions: "Reps",
    Duration: "Duration",
    Bodyweight: "Bodyweight",
    Explosive: "Explosive",
  };
  return map[t];
};

export const exerciseCategoryLabel = (c: ExerciseCategory): string => {
  const map: Record<ExerciseCategory, string> = {
    Strength: "Strength",
    Cardio: "Cardio",
    Flexibility: "Flexibility",
    Balance: "Balance",
    Plyometric: "Plyometric",
    Functional: "Functional",
  };
  return map[c];
};

export const exerciseIntensityLabel = (i: ExerciseIntensity): string => {
  const map: Record<ExerciseIntensity, string> = {
    Low: "Low",
    Med: "Med",
    High: "High",
    Max: "Max",
  };
  return map[i];
};

export const equipmentList: { value: EquipmentRequired; label: string }[] = [
  { value: EquipmentRequired.None, label: "None" },
  { value: EquipmentRequired.Barbell, label: "Barbell" },
  { value: EquipmentRequired.Dumbbell, label: "Dumbbell" },
  { value: EquipmentRequired.Kettlebell, label: "Kettlebell" },
  { value: EquipmentRequired.ResistanceBand, label: "Resistance Band" },
  { value: EquipmentRequired.Cable, label: "Cable" },
  { value: EquipmentRequired.MedicineBall, label: "Medicine Ball" },
  { value: EquipmentRequired.PlyoBox, label: "Plyo Box" },
  { value: EquipmentRequired.TRX, label: "TRX" },
  { value: EquipmentRequired.FoamRoller, label: "Foam Roller" },
  { value: EquipmentRequired.BattleRope, label: "Battle Rope" },
  { value: EquipmentRequired.Sled, label: "Sled" },
  { value: EquipmentRequired.Rower, label: "Rower" },
];

export const muscleGroupList: { value: MuscleGroup; label: string }[] = [
  { value: MuscleGroup.None, label: "None" },
  { value: MuscleGroup.Chest, label: "Chest" },
  { value: MuscleGroup.Back, label: "Back" },
  { value: MuscleGroup.Shoulders, label: "Shoulders" },
  { value: MuscleGroup.Biceps, label: "Biceps" },
  { value: MuscleGroup.Triceps, label: "Triceps" },
  { value: MuscleGroup.Forearms, label: "Forearms" },
  { value: MuscleGroup.Quadriceps, label: "Quadriceps" },
  { value: MuscleGroup.Hamstrings, label: "Hamstrings" },
  { value: MuscleGroup.Glutes, label: "Glutes" },
  { value: MuscleGroup.Calves, label: "Calves" },
  { value: MuscleGroup.Core, label: "Core" },
  { value: MuscleGroup.FullBody, label: "Full Body" },
];

export const equipmentLabels = (flags: number): string[] => {
  if (flags === 0) return ["None"];
  return equipmentList
    .filter((e) => e.value !== EquipmentRequired.None && (flags & e.value) !== 0)
    .map((e) => e.label);
};

export const muscleGroupLabels = (flags: number): string[] => {
  if (flags === 0) return ["None"];
  return muscleGroupList
    .filter((m) => m.value !== MuscleGroup.None && (flags & m.value) !== 0)
    .map((m) => m.label);
};

export const getSelectedFlags = (
  flags: number,
  items: { value: number }[]
): number[] => {
  return items
    .filter((item) => item.value !== 0 && (flags & item.value) !== 0)
    .map((item) => item.value);
};
