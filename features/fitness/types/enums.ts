export type ExerciseType = "Repetitions" | "Duration" | "Bodyweight" | "Explosive";

export type ExerciseCategory =
  | "Strength"
  | "Cardio"
  | "Flexibility"
  | "Balance"
  | "Plyometric"
  | "Functional";

export type ExerciseIntensity = "Low" | "Med" | "High" | "Max";

export type PlanState = "Draft" | "Active" | "Suspended";

export type LoadStatus = "Low" | "Normal" | "Elevated" | "High";

export type MedicalStatus = "Fit" | "Injured" | "Unknown";

export enum EquipmentRequired {
  None = 0,
  Barbell = 1,
  Dumbbell = 2,
  Kettlebell = 4,
  ResistanceBand = 8,
  Cable = 16,
  MedicineBall = 32,
  PlyoBox = 64,
  TRX = 128,
  FoamRoller = 256,
  BattleRope = 512,
  Sled = 1024,
  Rower = 2048,
}

export enum MuscleGroup {
  None = 0,
  Chest = 1,
  Back = 2,
  Shoulders = 4,
  Biceps = 8,
  Triceps = 16,
  Forearms = 32,
  Quadriceps = 64,
  Hamstrings = 128,
  Glutes = 256,
  Calves = 512,
  Core = 1024,
  FullBody = 2048,
}
