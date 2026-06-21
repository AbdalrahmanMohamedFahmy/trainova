"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import useCreateInjury from "@/app/utils/hooks/medicalhooks/useCreateInjury";
import type { InjuryType } from "@/app/types/medicalTypes";


const types: InjuryType[] = ["Muscular", "Bone", "Joint", "Ligament", "Other"]

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  averageRecoveryTimeInDayes: z.coerce.number().min(1, "Recovery time is required"),
  description: z.string().min(1, "Description is required"),
  injuryType: z.enum(types)
});

type FormData = z.infer<typeof schema>;

export default function CreateInjury() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      averageRecoveryTimeInDayes: 1,
      description: "",
      injuryType: types[0],
    },
  });

  const { mutate } = useCreateInjury()


  async function onSubmit(data: FormData) {

    mutate(data)

  }


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-[#0f172a] text-white p-6 rounded-2xl shadow-lg space-y-6"
    >
      {/* Header */}
      <div className="text-lg font-semibold">Create Injury</div>

      {/* Name + Recovery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Injury Name</label>
          <input
            {...register("name")}
            placeholder="e.g. Knee Inflammation"
            className="w-full bg-[#020617] border border-gray-700 rounded-lg px-3 py-2"
          />
          {errors.name && (
            <p className="text-red-400 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm mb-1">
            Average Recovery Time (days)
          </label>
          <input
            {...register("averageRecoveryTimeInDayes")}
            type="number"
            placeholder="e.g. 30"
            className="w-full bg-[#020617] border border-gray-700 rounded-lg px-3 py-2"
          />
          {errors.averageRecoveryTimeInDayes && (
            <p className="text-red-400 text-sm">
              {errors.averageRecoveryTimeInDayes.message}
            </p>
          )}
        </div>
      </div>

      {/* Injury Type */}
      <div>
        <label className="block text-sm mb-2">Injury Type</label>

        <Controller
          control={control}
          name="injuryType"
          render={({ field }) =>
          (<div className="flex flex-wrap gap-2">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => field.onChange(type)}
                className={`px-4 py-1 rounded-lg border text-sm transition ${field.value === type ? "btn-primary" : "btn-secondary"
                  }`}
              >
                {type}
              </button>
            ))}
          </div>)

          }

        />

      </div>

      {/* Description */}
      <div>
        <label className="block text-sm mb-1">Description</label>
        <textarea
          {...register("description")}
          rows={4}
          placeholder="Describe the injury..."
          className="w-full bg-[#020617] border border-gray-700 rounded-lg px-3 py-2"
        />
        {errors.description && (
          <p className="text-red-400 text-sm">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-2 rounded-lg font-medium btn-primary"
        >
          {isSubmitting ? "Creating..." : "Create Injury"}
        </button>

        <button
          type="button"
          className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}