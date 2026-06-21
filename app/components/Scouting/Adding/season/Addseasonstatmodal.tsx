import { X } from "lucide-react";

export interface SeasonStatForm {
  season: string;
  league: string;
  goals: number;
  assists: number;
  matches: number;
  passAccuracy: number;
  shotsPer90: number;
  xgPer90: number;
}

interface Props {
  isOpen: boolean;
  form: SeasonStatForm;
  isMutating: boolean;
  mutationError: string | null;
  onChange: (field: keyof SeasonStatForm, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export default function AddSeasonStatModal({
  isOpen,
  form,
  isMutating,
  mutationError,
  onChange,
  onClose,
  onSubmit,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-[420px] rounded-xl border border-slate-700 bg-slate-900 p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">
            Add Season Statistic
          </span>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              Season (e.g. 2023/2024)
            </label>
            <input
              value={form.season}
              onChange={(e) => onChange("season", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              League
            </label>
            <input
              value={form.league}
              onChange={(e) => onChange("league", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          {(
            [
              ["goals", "Goals"],
              ["assists", "Assists"],
              ["matches", "Matches"],
              ["passAccuracy", "Pass Acc. (%)"],
              ["shotsPer90", "Shots/90"],
              ["xgPer90", "xG/90"],
            ] as const
          ).map(([field, label]) => (
            <div key={field}>
              <label className="mb-1 block text-[11px] text-slate-400">
                {label}
              </label>
              <input
                type="number"
                value={form[field]}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
              />
            </div>
          ))}
        </div>

        {mutationError && (
          <div className="mt-3 text-[12px] text-red-400">{mutationError}</div>
        )}

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            disabled={isMutating}
            className="rounded-md border border-slate-700 px-3 py-1.5 text-[12px] text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={isMutating || !form.season.trim() || !form.league.trim()}
            className="rounded-md bg-green-500 px-3 py-1.5 text-[12px] font-semibold text-black hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isMutating ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}