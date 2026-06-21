"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import { useCreateTrainingSession } from "@/features/fitness/hooks";
import { trainingSessionFormSchema, type TrainingSessionFormData } from "@/features/fitness/schemas";
import { MotionPage } from "@/app/components/Motion/MotionComponents";
import type { PlanState } from "@/features/fitness/types";

const planStates: PlanState[] = ["Draft", "Active", "Suspended"];

export default function CreateSession() {
  const router = useRouter();
  const { mutate: createSession, isPending } = useCreateTrainingSession();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TrainingSessionFormData>({
    resolver: zodResolver(trainingSessionFormSchema),
    defaultValues: {
      sessionName: "",
      place: "",
      planState: "Draft",
      willHappenAt: "",
    },
  });

  const onSubmit = (data: TrainingSessionFormData) => {
    createSession(
      {
        sessionName: data.sessionName,
        place: data.place || null,
        planState: data.planState,
        willHappenAt: data.willHappenAt || null,
      },
      {
        onSuccess: () => router.push("/fitness/sessions"),
      }
    );
  };

  return (
    <MotionPage>
      <header className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1>Create Training Session</h1>
          <p className="text-muted-foreground">Schedule a new football training session</p>
        </div>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-6">
        <div className="card space-y-4">
          <div className="space-y-1">
            <label className="label">Session Name *</label>
            <input
              {...register("sessionName")}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
              placeholder="Morning Strength Training"
            />
            {errors.sessionName && (
              <p className="text-xs text-danger">{errors.sessionName.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="label">Place</label>
              <input
                {...register("place")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
                placeholder="Training Ground A"
              />
            </div>
            <div className="space-y-1">
              <label className="label">State</label>
              <select
                {...register("planState")}
                className="w-full px-3 py-2 rounded-xl bg-secondarybg border border-border text-primarytx focus:outline-none focus:border-info transition-colors text-sm"
              >
                {planStates.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="label">Scheduled Date</label>
            <input
              type="datetime-local"
              {...register("willHappenAt")}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={isPending} className="btn-primary">
            {isPending ? "Creating..." : "Create Session"}
          </button>
        </div>
      </form>
    </MotionPage>
  );
}