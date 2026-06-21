import { z } from "zod";

export const trainingSessionFormSchema = z.object({
  sessionName: z.string().min(1, "Session name is required"),
  place: z.string().optional(),
  planState: z.enum(["Draft", "Active", "Suspended"]),
  willHappenAt: z.string().optional(),
});

export type TrainingSessionFormData = z.infer<typeof trainingSessionFormSchema>;
