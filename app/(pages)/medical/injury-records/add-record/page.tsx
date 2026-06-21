"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import SearchBox from "@/app/components/SearchBox";
import useGetInjurys from "@/app/utils/hooks/medicalhooks/useGetInjurys";
import type { InjuryCause, InjurySeverity, Injury, InjuryStatus } from "@/app/types/medicalTypes";
import { DatePickerDemo } from "@/components/ui/DatePicker";
import { cn } from "@/lib/utils";

import { useRouter } from "next/navigation";
import { useState } from "react";
import useGetMedicalAnalytics from "@/app/utils/hooks/medicalhooks/useGetMedicalAnalytics";
import useCreatePlayerInjury from "@/app/utils/hooks/medicalhooks/useCreatePlayerInjury";

const InjuredParts = ["HeadAndNeck", "ChestAndTorso", "LeftArm", "RightArm", "LeftLeg", "RightLeg", "RightAnkle", "LeftAnkle", "Quadriceps"] as const;

const StatusBtn = ["InHealing", "Ended"] as const;

const SeverityBtn: InjurySeverity[] = [
"Mild" ,"Medium" ,"Severe"
] ;

const InjuryCauseBtn :InjuryCause[] = [
"Training" , "Match",  "OverUse" , "Collision",  "Unknown"
]
const types = ["Muscular", "Bone", "Joint", "Ligament", "Other"]
const addRecordSchema = z.object({
  playerId: z.string().min(1, "Player is required"),

  injuryId: z.string().min(1, "Injury is required"),

  status: z.enum(StatusBtn),

  severtiyGrade: z.enum(SeverityBtn),

  cause: z.enum(InjuryCauseBtn),

  bodyPart: z.enum(InjuredParts),

  isNew: z.boolean(),

  happendAt: z.date(),

  expectedReturnDate: z.date(),

  notes: z.string().max(200, "Notes must be less than 200 characters"),
});

type AddRecordFormData = z.infer<typeof addRecordSchema>;


export default function AddRecord() {
  const { data } = useGetInjurys();
  const router = useRouter();
  const [search, setSearch] = useState("");
const {mutate}= useCreatePlayerInjury();
  const { data: medicalAnalytics, isLoading } = useGetMedicalAnalytics({ SearchName: search });
  const players = medicalAnalytics?.squadHealthProfiles?.flatMap(g => g.players) ?? [];
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AddRecordFormData>({
    resolver: zodResolver(addRecordSchema),

    defaultValues: {
      playerId: "",
      injuryId: "",
      status: "InHealing",
      severtiyGrade: "Mild",
      cause: "Unknown",
      bodyPart: "Quadriceps",
      isNew: false,
      notes: "",
    },
  });

  function onSubmit(
    data: AddRecordFormData
  ) {
    const payload = {
      ...data,
      status: data.status as InjuryStatus,
      happendAt: data.happendAt.toISOString(),
      expectedReturnDate: data.expectedReturnDate.toISOString(),
    };
    mutate(payload, {
      onSuccess: () => {
        router.push("/medical/injury-records");
      },
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">
          Record New Injury
        </h2>

        <p className="text-muted-foreground mt-1">
          Creates a new PlayerInjury entity linked
          to a player and an injury type from the
          library.
        </p>
      </div>

      {/* Step 1 */}
      <div className="card space-y-5">
        <header>
          <div className="flex gap-4 items-center">
            <div className="text-success bg-success/12 h-10 w-10 flex items-center justify-center border border-success rounded-full font-semibold">
              1
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Select Player
              </h3>

              <p className="text-sm text-muted-foreground">
                Search the squad roster to link
                this PlayerInjury to a player.
              </p>
            </div>
          </div>
        </header>

        <div>
          <SearchBox
            placeholder="Search player..."
            onSearch={setSearch}
          />

          {isLoading && <p>Loading...</p>}
          {players.map((player) => {
            const active =
              watch("playerId") === player.playerId;

            return (
              <button
                type="button"
                key={player.playerId}
                onClick={() =>
                  setValue("playerId", player.playerId)
                }
                className={cn(
                  "card my-4 w-full text-left",
                  active && "border-success"
                )}
              >
                {player.fullName}
              </button>
            );
          })}
        </div>

        {errors.playerId && (
          <p className="text-sm text-red-400">
            {errors.playerId.message}
          </p>
        )}
      </div>

      {/* Step 2 */}
      <div className="card space-y-5">
        <header>
          <div className="flex gap-4 items-center">
            <div className="text-success bg-success/12 h-10 w-10 flex items-center justify-center border border-success rounded-full font-semibold">
              2
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Select Injury
              </h3>

              <p className="text-sm text-muted-foreground">
                Link to an existing injury in the
                library or define a new one.
              </p>
            </div>
          </div>
        </header>

        <div className="card space-y-4">
          {data?.map((injury: Injury) => {
            const active =
              watch("injuryId") === injury.id;

            return (
              <button
                type="button"
                key={injury.id}
                onClick={() =>
                  setValue(
                    "injuryId",
                    injury.id
                  )
                }
                className={cn(
                  "card-glass border text-left p-4 transition-all",
                  active
                    ? "border-success bg-success/10"
                    : "border-border"
                )}
              >
                <div>
                  <h4 className="font-medium">
                    {injury.name}
                  </h4>

                  <p className="text-sm text-muted-foreground mt-1">
                    Injury Type:
                    <span className="ml-1">
                      {
                        injury.injuryType
                      }
                    </span>
                    · Avg Recovery:
                    <span className="ml-1">
                      {
                        injury.averageRecoveryTimeInDayes
                      }
                    </span>
                  </p>

                  <p className="text-sm text-muted-foreground mt-1">
                    {injury.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {errors.injuryId && (
          <p className="text-sm text-red-400">
            {errors.injuryId.message}
          </p>
        )}
      </div>

      {/* Step 3 */}
      <div className="card space-y-6">
        <header>
          <div className="flex gap-4 items-center">
            <div className="text-success bg-success/12 h-10 w-10 flex items-center justify-center border border-success rounded-full font-semibold">
              3
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Player Injury Fields
              </h3>

              <p className="text-sm text-muted-foreground">
                Specific data for this player&#39;s
                injury instance.
              </p>
            </div>
          </div>
        </header>

        {/* Status */}
        <div className="space-y-3">
          <label className="font-medium">
            Status
          </label>

<Controller
control={control}
name="status"
render={({ field }) => (

            <div className="flex flex-wrap gap-3">
            {StatusBtn.map((status) => {
        
              return (
                <button
                  type="button"
                  key={status}
                  onClick={() =>
                 field.onChange(status)
                  }
                  className={
                    
                    field.value === status ? "btn-primary" : "btn-secondary"
                  }
                >
                  {status}
                </button>
              );
            })}
          </div>
)}
/>

        </div>

        {/* Severity */}
        <div className="space-y-3">
          <label className="font-medium">
            Severity Grade
          </label>

          <div className="flex flex-wrap gap-3">
            {SeverityBtn.map((severity) => {
              const active =
                watch("severtiyGrade") === severity;

              return (
                <button
                  type="button"
                  key={severity}
                  onClick={() =>
                    setValue(
                      "severtiyGrade",
                      severity
                    )
                  }
                  className={
                    active
                      ? "btn-primary"
                      : "btn-secondary"
                  }
                >
                  {severity}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cause */}
        <div className="space-y-3">
          <label className="font-medium">
            Injury Cause
          </label>

          <div className="flex flex-wrap gap-3">
            {InjuryCauseBtn.map((cause) => {
              const active =
                watch("cause") === cause;

              return (
                <button
                  type="button"
                  key={cause}
                  onClick={() =>
                    setValue(
                      "cause",
                      cause
                    )
                  }
                  className={
                    active
                      ? "btn-primary"
                      : "btn-secondary"
                  }
                >
                  {cause}
                </button>
              );
            })}
          </div>
        </div>

        {/* Injured Part */}
        <div className="space-y-3">
          <label className="font-medium">
            Injured Part
          </label>

          <div className="flex flex-wrap gap-3">
            {InjuredParts.map((part) => {
              const active =
                watch("bodyPart") === part;

              return (
                <button
                  type="button"
                  key={part}
                  onClick={() =>
                    setValue(
                      "bodyPart",
                      part
                    )
                  }
                  className={
                    active
                      ? "btn-primary"
                      : "btn-secondary"
                  }
                >
                  {part}
                </button>
              );
            })}
          </div>
        </div>

        {/* Is New */}
        <div className="flex items-center gap-3">
          <input
            id="isNew"
            type="checkbox"
            {...register("isNew")}
            className="h-4 w-4"
          />

          <label
            htmlFor="isNew"
            className="font-medium"
          >
            Is this a new injury?
          </label>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="font-medium">
              Happened At
            </label>

            <DatePickerDemo
              value={watch("happendAt")}
              onChange={(date) =>
                setValue(
                  "happendAt",
                  date!
                )
              }
            />

            {errors.happendAt && (
              <p className="text-sm text-red-400">
                {errors.happendAt.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="font-medium">
              Expected Return Date
            </label>

            <DatePickerDemo
              value={watch(
                "expectedReturnDate"
              )}
              onChange={(date) =>
                date && setValue(
                  "expectedReturnDate",
                  date
                )
              }
            />
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="font-medium">
            Notes
          </label>

          <textarea
            {...register("notes")}
            rows={5}
            placeholder="Additional medical observations..."
            className="input w-full resize-none py-3"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            className="btn-secondary"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary"
          >
            {isSubmitting
              ? "Saving..."
              : "Save Injury Record"}
          </button>
        </div>
      </div>
    </form>
  );
}