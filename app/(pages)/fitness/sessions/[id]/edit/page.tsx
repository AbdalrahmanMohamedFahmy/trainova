"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import { useTrainingSessionById, useUpdateTrainingSession } from "@/features/fitness/hooks";
import { trainingSessionFormSchema, type TrainingSessionFormData } from "@/features/fitness/schemas";
import { MotionPage, SkeletonDetail, EmptyState } from "@/app/components/Motion/MotionComponents";
import type { PlanState } from "@/features/fitness/types";

const planStates: PlanState[] = ["Draft", "Active", "Suspended"];

function toDatetimeLocal(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function EditSession() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isLoading, isError } = useTrainingSessionById(id);
  const { mutate: updateSession, isPending } = useUpdateTrainingSession();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TrainingSessionFormData>({
    resolver: zodResolver(trainingSessionFormSchema),
  });

  useEffect(() => {
    if (session) {
      reset({
        sessionName: session.sessionName,
        place: session.place ?? "",
        planState: session.planState,
        willHappenAt: toDatetimeLocal(session.willHappenAt),
      });
    }
  }, [session, reset]);

  const onSubmit = (data: TrainingSessionFormData) => {
    updateSession(
      {
        id,
        data: {
          sessionName: data.sessionName,
          place: data.place || null,
          planState: data.planState,
          state: data.planState,
          willHappenAt: data.willHappenAt ? new Date(data.willHappenAt).toISOString() : null,
        },
      },
      { onSuccess: () => router.push(`/fitness/sessions/${id}`) }
    );
  };

  if (isLoading) return <MotionPage><SkeletonDetail /></MotionPage>;
  if (isError || !session) {
    return (
      <MotionPage>
        <EmptyState title="Session not found" message="Could not load the requested session." />
      </MotionPage>
    );
  }

  return (
    <MotionPage>
      <header className="flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:bg-white/5 transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1>Edit Session</h1>
          <p className="text-muted-foreground">{session.sessionName}</p>
        </div>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-6">
        <div className="card space-y-4">
          <div className="space-y-1">
            <label className="label">Session Name *</label>
            <input
              {...register("sessionName")}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            />
            {errors.sessionName && <p className="text-xs text-danger">{errors.sessionName.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="label">Place</label>
              <input
                {...register("place")}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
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
          <button type="button" onClick={() => router.back()} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={isPending} className="btn-primary">
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </MotionPage>
  );
}