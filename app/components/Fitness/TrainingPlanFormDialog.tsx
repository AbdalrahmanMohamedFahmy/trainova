"use client";

import { useForm, Controller } from "react-hook-form";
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
import { DatePickerDemo } from "@/components/ui/DatePicker";
import type { TrainingSession, PlanState } from "@/app/types/fitnessTypes";

const planStates: PlanState[] = ["Draft", "Active", "Suspended"];

const sessionSchema = z.object({
  sessionName: z.string().min(1, "Session name is required"),
  place: z.string().optional(),
  planState: z.enum(["Draft", "Active", "Suspended"]),
  willHappenAt: z.date().optional(),
});

type SessionFormData = z.infer<typeof sessionSchema>;

interface TrainingPlanFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  session?: TrainingSession | null;
  isSubmitting?: boolean;
}

export default function TrainingPlanFormDialog({
  open,
  onClose,
  onSubmit,
  session,
  isSubmitting,
}: TrainingPlanFormDialogProps) {
  const isEdit = !!session;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<SessionFormData>({
    resolver: zodResolver(sessionSchema) as any,
    defaultValues: {
      sessionName: "",
      place: "",
      planState: "Draft",
    },
  });

  useEffect(() => {
    if (session) {
      reset({
        sessionName: session.sessionName,
        place: session.place ?? "",
        planState: session.planState,
        willHappenAt: session.willHappenAt
          ? new Date(session.willHappenAt)
          : undefined,
      });
    } else {
      reset();
    }
  }, [session, reset]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Training Session" : "New Training Session"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the session details below."
              : "Create a new training session."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="label">Session Name *</label>
            <input
              {...register("sessionName")}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
              placeholder="Morning Strength Training"
            />
            {errors.sessionName && (
              <p className="text-xs text-danger">
                {errors.sessionName.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="label">Place</label>
              <input
                {...register("place")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                placeholder="Main Gym"
              />
            </div>
            <div className="space-y-1">
              <label className="label">State *</label>
              <select
                {...register("planState")}
                className="w-full px-3 py-2 rounded-xl bg-secondarybg border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm"
              >
                {planStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="label">Scheduled Date</label>
            <Controller
              control={control}
              name="willHappenAt"
              render={({ field }) => (
                <DatePickerDemo
                  value={field.value}
                  onChange={(d) => field.onChange(d ?? undefined)}
                />
              )}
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
                ? "Update Session"
                : "Create Session"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
