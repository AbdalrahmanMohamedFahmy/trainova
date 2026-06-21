import { z } from "zod";

export const exerciseFormSchema = z.object({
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

export type ExerciseFormData = z.infer<typeof exerciseFormSchema>;
