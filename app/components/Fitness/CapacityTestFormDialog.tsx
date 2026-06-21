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

const testSchema = z.object({
  maximumOxygenConsumption: z.coerce.number().min(1, "Required"),
  yoYoIntermittentRecoveryLevel1Distance: z.coerce.number().min(1, "Required"),
  yoYoIntermittentRecoveryLevel2Distance: z.coerce.number().optional(),
  time10Meters: z.coerce.number().min(0.1, "Required"),
  time30Meters: z.coerce.number().min(0.1, "Required"),
  countermovementJumpHeight: z.coerce.number().min(1, "Required"),
  reactiveStrengthIndex: z.coerce.number().min(0.1, "Required"),
});

type TestFormData = z.infer<typeof testSchema>;

interface CapacityTestFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  playerId: string;
  isSubmitting?: boolean;
}

export default function CapacityTestFormDialog({
  open,
  onClose,
  onSubmit,
  playerId,
  isSubmitting,
}: CapacityTestFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TestFormData>({
    resolver: zodResolver(testSchema) as any,
    defaultValues: {
      maximumOxygenConsumption: 0,
      yoYoIntermittentRecoveryLevel1Distance: 0,
      yoYoIntermittentRecoveryLevel2Distance: 0,
      time10Meters: 0,
      time30Meters: 0,
      countermovementJumpHeight: 0,
      reactiveStrengthIndex: 0,
    },
  });

  useEffect(() => {
    if (!open) reset();
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Record Capacity Test</DialogTitle>
          <DialogDescription>
            Enter the player's physical capacity test results
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="label">VO₂ Max *</label>
              <input
                type="number"
                step="0.1"
                {...register("maximumOxygenConsumption")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="e.g. 55.0"
              />
              {errors.maximumOxygenConsumption && (
                <p className="text-xs text-danger">{errors.maximumOxygenConsumption.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="label">Yo-Yo IR1 *</label>
              <input
                type="number"
                step="1"
                {...register("yoYoIntermittentRecoveryLevel1Distance")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="meters"
              />
              {errors.yoYoIntermittentRecoveryLevel1Distance && (
                <p className="text-xs text-danger">{errors.yoYoIntermittentRecoveryLevel1Distance.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="label">Yo-Yo IR2</label>
              <input
                type="number"
                step="1"
                {...register("yoYoIntermittentRecoveryLevel2Distance")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="meters"
              />
            </div>
            <div className="space-y-1">
              <label className="label">10m Sprint (s) *</label>
              <input
                type="number"
                step="0.01"
                {...register("time10Meters")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="e.g. 1.65"
              />
              {errors.time10Meters && (
                <p className="text-xs text-danger">{errors.time10Meters.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="label">30m Sprint (s) *</label>
              <input
                type="number"
                step="0.01"
                {...register("time30Meters")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="e.g. 4.15"
              />
              {errors.time30Meters && (
                <p className="text-xs text-danger">{errors.time30Meters.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="label">CMJ (cm) *</label>
              <input
                type="number"
                step="0.1"
                {...register("countermovementJumpHeight")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="e.g. 42.5"
              />
              {errors.countermovementJumpHeight && (
                <p className="text-xs text-danger">{errors.countermovementJumpHeight.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="label">RSI *</label>
              <input
                type="number"
                step="0.01"
                {...register("reactiveStrengthIndex")}
                className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
                placeholder="e.g. 2.45"
              />
              {errors.reactiveStrengthIndex && (
                <p className="text-xs text-danger">{errors.reactiveStrengthIndex.message}</p>
              )}
            </div>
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
              {isSubmitting ? "Saving..." : "Record Test"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
