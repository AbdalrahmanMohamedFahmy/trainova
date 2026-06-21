import type { ExerciseType, ExerciseCategory, ExerciseIntensity, EquipmentRequired, MuscleGroup } from "./enums";

export interface CreateExerciseRequest {
  name?: string | null;
  code?: string | null;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration?: string | null;
  defaultRestBetweenSetsSec?: number | null;
  typicalLoad?: string | null;
  recoveryTimeHours?: number | null;
  description?: string | null;
  contraindications?: string | null;
}

export interface UpdateExerciseRequest {
  name?: string | null;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration?: string | null;
  defaultRestBetweenSetsSec?: number | null;
  description?: string | null;
  contraindications?: string | null;
}

export interface Exercise {
  id: string;
  name: string;
  code: string | null;
  type: ExerciseType;
  category: ExerciseCategory;
  equipmentRequired: EquipmentRequired;
  targetMuscleGroups: MuscleGroup;
  defaultIntensity: ExerciseIntensity;
  defaultSets: number;
  defaultRepsOrDuration: string | null;
  defaultRestBetweenSetsSec: number | null;
  typicalLoad: string | null;
  recoveryTimeHours: number | null;
  description: string | null;
  contraindications: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface ExerciseQueryParams {
  ExerciseCatagory?: ExerciseCategory;
  Search?: string;
  SortBy?: string;
  SortDir?: string;
  Page?: number;
  PageSize?: number;
}
