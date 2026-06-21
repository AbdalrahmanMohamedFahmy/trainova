import { X } from "lucide-react";

export interface MatchForm {
  matchDate: string;
  matchName: string;
  goals: number;
  assists: number;
  rating: number;
  scoutNotes: string;
}

interface Props {
  isOpen: boolean;
  form: MatchForm;
  isMutating: boolean;
  mutationError: string | null;
  onChange: (field: keyof MatchForm, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export default function AddMatchModal({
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
          <span className="text-sm font-semibold text-white">Add Match</span>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              Match Name
            </label>
            <input
              value={form.matchName}
              onChange={(e) => onChange("matchName", e.target.value)}
              placeholder="e.g. Al Ahly vs Zamalek"
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              Match Date
            </label>
            <input
              type="date"
              value={form.matchDate}
              onChange={(e) => onChange("matchDate", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Goals</label>
            <input
              type="number"
              min={0}
              value={form.goals}
              onChange={(e) => onChange("goals", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Assists</label>
            <input
              type="number"
              min={0}
              value={form.assists}
              onChange={(e) => onChange("assists", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              Rating (0–10)
            </label>
            <input
              type="number"
              min={0}
              max={10}
              step={0.1}
              value={form.rating}
              onChange={(e) => onChange("rating", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>

          <div className="col-span-2">
            <label className="mb-1 block text-[11px] text-slate-400">
              Scout Notes
            </label>
            <textarea
              value={form.scoutNotes}
              onChange={(e) => onChange("scoutNotes", e.target.value)}
              rows={3}
              placeholder="Notes about the player's performance in this match..."
              className="w-full resize-none rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-green-500"
            />
          </div>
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
            disabled={isMutating || !form.matchName.trim() || !form.matchDate.trim()}
            className="rounded-md bg-green-500 px-3 py-1.5 text-[12px] font-semibold text-black hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isMutating ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}