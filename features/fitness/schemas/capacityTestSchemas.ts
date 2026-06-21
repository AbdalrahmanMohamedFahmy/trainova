import { z } from "zod";

export const capacityTestFormSchema = z.object({
  maximumOxygenConsumption: z.coerce.number().min(1, "Required"),
  yoYoIntermittentRecoveryLevel1Distance: z.coerce.number().min(1, "Required"),
  yoYoIntermittentRecoveryLevel2Distance: z.coerce.number().optional(),
  time10Meters: z.coerce.number().min(0.1, "Required"),
  time30Meters: z.coerce.number().min(0.1, "Required"),
  countermovementJumpHeight: z.coerce.number().min(1, "Required"),
  reactiveStrengthIndex: z.coerce.number().min(0.1, "Required"),
});

export type CapacityTestFormData = z.infer<typeof capacityTestFormSchema>;
