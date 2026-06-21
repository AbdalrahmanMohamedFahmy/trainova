import { z } from "zod";

export const sessionExerciseFormSchema = z.object({
  exerciseId: z.string().min(1, "Exercise is required"),
  intensity: z.enum(["Low", "Med", "High", "Max"]),
  sets: z.coerce.number().min(0).optional().nullable(),
  repsOrDuration: z.string().optional().nullable(),
  rounds: z.coerce.number().min(0).optional().nullable(),
  activeTimeSec: z.coerce.number().min(0).optional().nullable(),
  restTimeSec: z.coerce.number().min(0).optional().nullable(),
  loadDetails: z.string().optional().nullable(),
});

export type SessionExerciseFormData = z.infer<typeof sessionExerciseFormSchema>;

export const sessionExerciseEditSchema = z.object({
  intensity: z.enum(["Low", "Med", "High", "Max"]),
  sets: z.coerce.number().min(0).optional().nullable(),
  repsOrDuration: z.string().optional().nullable(),
  rounds: z.coerce.number().min(0).optional().nullable(),
  activeTimeSec: z.coerce.number().min(0).optional().nullable(),
  restTimeSec: z.coerce.number().min(0).optional().nullable(),
  loadDetails: z.string().optional().nullable(),
});

export type SessionExerciseEditFormData = z.infer<typeof sessionExerciseEditSchema>;