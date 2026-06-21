import { type CreateCandidatePayload } from "@/features/candidate/candidates/candidates.types";
import { Section } from "./Section";
import { TECHNICAL_STATS } from "./Constants";

interface TechnicalStatsProps {
  form: CreateCandidatePayload;
  set: (field: keyof CreateCandidatePayload, value: string | number) => void;
  num: (v: string) => number;
}

export function TechnicalStats({ form, set, num }: TechnicalStatsProps) {
  return (
    <Section label="Technical stats (0–100)">
      <div className="grid grid-cols-4 gap-2">
        {TECHNICAL_STATS.map(([key, label]) => (
          <div key={key} className="flex flex-col gap-1 items-center bg-slate-800 rounded-lg p-2">
            <span className="text-[11px] text-slate-400 text-center">{label}</span>
            <input
              type="number"
              min={0}
              max={100}
              value={(form[key] as number) || ""}
              onChange={(e) => set(key, num(e.target.value))}
              className="w-full h-8 text-center rounded-md border border-slate-700 text-sm bg-slate-900 text-white outline-none focus:border-green-500"
              placeholder="—"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}