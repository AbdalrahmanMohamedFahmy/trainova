'use client'
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePickerDemo } from "@/components/ui/DatePicker";
const types = ["Muscular", "Bone", "Joint", "Ligament", "Other"]
const formSchame = z.object({
    name: z.string().min(1, "Name is required"),
    time: z.coerce.number().min(1, "Recovery time is required"),
    description: z.string().min(1, "Description is required"),
    type: z.enum(types),
    injuryDate: z.date()
})
type FormData = z.infer<typeof formSchame>


export default function InjuryLibrary() {
    const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(formSchame),
        defaultValues: {
            name: "",
            time: 0,
            description: "",
            type: "Muscular",
            injuryDate: undefined
        }
    })

    const onSubmit = (data: FormData) => {
        console.log(data)
    }
    return (
        <div>
            <h1>Create Injry</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Name</label>
                    < input type="text" {...register("name")} />
                </div>
                <div>
                    <label>Recovery Time</label>
                    <input type="number" {...register("time", { valueAsNumber: true })} />
                </div>
                <div>

                    <label>Description</label>
                    < input type="text" {...register("description")} />
                </div>
                <Controller
                    control={control}
                    name="type"
                    render={({ field }) => (
                        <div>
                            {types.map((t) => <button key={t} onClick={() => field.onChange(t)}>{t}</button>)
                            }    </div>)}

            />
                < label>Type</label>
                <div>

                </div>
                <Controller
  control={control}
  name="injuryDate"
  render={({ field }) => (
    <DatePickerDemo
      value={field.value}
      onChange={field.onChange}
    />
  )}
/>
                <button >Submit</button>
            </form>
        </div>
    )
}
