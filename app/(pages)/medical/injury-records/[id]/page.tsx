"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import useGetPlayerInjury from "@/app/utils/hooks/medicalhooks/useGetPlayerInjury";
import useUpdatePlayerInjury from "@/app/utils/hooks/medicalhooks/useUpdatePlayerInjury";
import type { InjuryStatus, BodyPart, InjuryCause, InjurySeverity } from "@/app/types/medicalTypes";
import { DatePickerDemo } from "@/components/ui/DatePicker";
import { cn } from "@/lib/utils";

const StatusOptions = ["InHealing", "InRecovery", "Ended"] as const;
const SeverityOptions: InjurySeverity[] = ["Mild", "Medium", "Severe"];
const CauseOptions: InjuryCause[] = ["Training", "Match", "OverUse", "Collision", "Unknown"];
const BodyPartOptions: BodyPart[] = [
  "HeadAndNeck", "ChestAndTorso", "LeftArm", "RightArm",
  "LeftLeg", "RightLeg", "RightAnkle", "LeftAnkle", "Quadriceps",
];

const editSchema = z.object({
  status: z.enum(StatusOptions),
  newStatus: z.enum(StatusOptions),
  severtiyGrade: z.enum(SeverityOptions),
  cause: z.enum(CauseOptions),
  bodyPart: z.enum(BodyPartOptions),
  isNew: z.boolean(),
  happendAt: z.date(),
  expectedReturnDate: z.date(),
  returnedAt: z.date().optional().nullable(),
  notes: z.string().max(500),
});

type EditFormData = z.infer<typeof editSchema>;

export default function EditPlayerInjury() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: allRecords, isLoading } = useGetPlayerInjury();
  const { mutate: update } = useUpdatePlayerInjury();

  const playerInjury = useMemo(
    () => allRecords?.find((r) => r.playerInjuryId === id) ?? null,
    [allRecords, id]
  );

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditFormData>({
    resolver: zodResolver(editSchema),
  });

  // Pre-fill form once data loads
  useEffect(() => {
    if (!playerInjury) return;
    reset({
      status: playerInjury.status,
      newStatus: playerInjury.status,
      severtiyGrade: gradeToSeverity(playerInjury.severtiyGrade),
      cause: playerInjury.cause,
      bodyPart: playerInjury.bodyPart,
      isNew: playerInjury.isNew,
      happendAt: new Date(playerInjury.happendAt),
      expectedReturnDate: new Date(playerInjury.expectedReturnDate),
      returnedAt: playerInjury.returnedAt ? new Date(playerInjury.returnedAt) : null,
      notes: playerInjury.notes,
    });
  }, [playerInjury, reset]);

  function onSubmit(data: EditFormData) {
    update(
      {
        id,
        data: {
          status: data.status,
          newStatus: data.newStatus,
          severtiyGrade: data.severtiyGrade,
          cause: data.cause,
          bodyPart: data.bodyPart,
          isNew: data.isNew,
          happendAt: data.happendAt.toISOString(),
          expectedReturnDate: data.expectedReturnDate.toISOString(),
          returnedAt: data.returnedAt ? data.returnedAt.toISOString() : null,
          notes: data.notes,
        },
      },
      { onSuccess: () => router.push("/medical/injury-records") }
    );
  }

  if (isLoading) return <p className="text-muted-foreground">Loading injury record...</p>;
  if (!playerInjury) return <p className="text-muted-foreground">Injury record not found.</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Update Injury Record</h2>
        <p className="text-muted-foreground mt-1">
          {playerInjury.userFullName} — {playerInjury.injuryName}
        </p>
      </div>

      {/* Status & New Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <label className="font-medium">Current Status</label>
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {StatusOptions.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => field.onChange(s)}
                    className={field.value === s ? "btn-primary" : "btn-secondary"}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          />
        </div>
        <div className="space-y-3">
          <label className="font-medium">New Status</label>
          <Controller
            control={control}
            name="newStatus"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {StatusOptions.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => field.onChange(s)}
                    className={field.value === s ? "btn-primary" : "btn-secondary"}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          />
        </div>
      </div>

      {/* Severity */}
      <div className="space-y-3">
        <label className="font-medium">Severity Grade</label>
        <div className="flex flex-wrap gap-2">
          {SeverityOptions.map((s) => {
            const active = watch("severtiyGrade") === s;
            return (
              <button
                type="button"
                key={s}
                onClick={() => setValue("severtiyGrade", s)}
                className={active ? "btn-primary" : "btn-secondary"}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cause */}
      <div className="space-y-3">
        <label className="font-medium">Cause</label>
        <div className="flex flex-wrap gap-2">
          {CauseOptions.map((c) => {
            const active = watch("cause") === c;
            return (
              <button
                type="button"
                key={c}
                onClick={() => setValue("cause", c)}
                className={active ? "btn-primary" : "btn-secondary"}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body Part */}
      <div className="space-y-3">
        <label className="font-medium">Body Part</label>
        <div className="flex flex-wrap gap-2">
          {BodyPartOptions.map((bp) => {
            const active = watch("bodyPart") === bp;
            return (
              <button
                type="button"
                key={bp}
                onClick={() => setValue("bodyPart", bp)}
                className={cn(
                  "px-3 py-1 rounded-lg border text-sm transition",
                  active ? "btn-primary" : "btn-secondary"
                )}
              >
                {bp}
              </button>
            );
          })}
        </div>
      </div>

      {/* Is New */}
      <div className="flex items-center gap-3">
        <input id="isNew" type="checkbox" {...register("isNew")} className="h-4 w-4" />
        <label htmlFor="isNew" className="font-medium">Is this a new injury?</label>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="font-medium">Happened At</label>
          <DatePickerDemo value={watch("happendAt")} onChange={(d) => d && setValue("happendAt", d)} />
          {errors.happendAt && <p className="text-sm text-red-400">{errors.happendAt.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="font-medium">Expected Return</label>
          <DatePickerDemo value={watch("expectedReturnDate")} onChange={(d) => d && setValue("expectedReturnDate", d)} />
        </div>
        <div className="space-y-2">
          <label className="font-medium">Returned At</label>
          <DatePickerDemo value={watch("returnedAt") ?? undefined} onChange={(d) => setValue("returnedAt", d ?? null)} />
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <label className="font-medium">Notes</label>
        <textarea {...register("notes")} rows={4} className="input w-full resize-none py-3" placeholder="Medical notes..." />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => router.push("/medical/injury-records")} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? "Saving..." : "Update Record"}
        </button>
      </div>
    </form>
  );
}

/** Map API numeric grade string → severity label */
function gradeToSeverity(grade: string): InjurySeverity {
  if (grade === "1") return "Mild";
  if (grade === "2") return "Medium";
  return "Severe";
}
