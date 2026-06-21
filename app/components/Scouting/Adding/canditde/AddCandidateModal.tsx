"use client";

import { Position } from "@/features/candidate/candidates/candidates.types";
import { Section } from "./Section";
import { Field } from "./Field";
import { TechnicalStats } from "./Technicalstats";
import { StatusSelector } from "./Statusselector";
import { useAddCandidateForm } from "./Useaddcandidateform";

interface AddCandidateModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddCandidateModal({ open, onClose }: AddCandidateModalProps) {
  const {
    form,
    set,
    num,
    selectedStatus,
    toggleStatus,
    isMutating,
    mutationError,
    handleSubmit,
  } = useAddCandidateForm(onClose);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 overflow-y-auto p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-slate-900 rounded-xl border border-slate-700 w-full max-w-2xl my-auto">

        {/* ---- Header ---- */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <h2 className="text-sm font-semibold text-white">Add candidate</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* ---- Body ---- */}
        <div className="px-6 py-5 flex flex-col gap-6">

          {/* Personal info */}
          <Section label="Personal info">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full name">
                <input value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="e.g. Mohamed Salah" />
              </Field>
              <Field label="Nationality">
                <input value={form.nationality} onChange={(e) => set("nationality", e.target.value)} placeholder="e.g. Egyptian" />
              </Field>
              <Field label="Date of birth">
                <input type="date" value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
              </Field>
              <Field label="Age">
                <input type="number" value={form.age || ""} onChange={(e) => set("age", num(e.target.value))} placeholder="e.g. 24" min={14} max={45} />
              </Field>
              <Field label="Height (cm)">
                <input type="number" value={form.height || ""} onChange={(e) => set("height", num(e.target.value))} placeholder="e.g. 178" />
              </Field>
              <Field label="Weight (kg)">
                <input type="number" value={form.weight || ""} onChange={(e) => set("weight", num(e.target.value))} placeholder="e.g. 72" />
              </Field>
            </div>
          </Section>

          <hr className="border-slate-700" />

          {/* Club & contract */}
          <Section label="Club & contract">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Current team">
                <input value={form.currentTeamName} onChange={(e) => set("currentTeamName", e.target.value)} placeholder="e.g. Al Ahly" />
              </Field>
              <Field label="Agent">
                <input value={form.agent} onChange={(e) => set("agent", e.target.value)} placeholder="Agent name" />
              </Field>
              <Field label="Contract end">
                <input type="date" value={form.contractEnd} onChange={(e) => set("contractEnd", e.target.value)} />
              </Field>
              <Field label="Market value (€)">
                <input type="number" value={form.marketValue || ""} onChange={(e) => set("marketValue", num(e.target.value))} placeholder="e.g. 1500000" />
              </Field>
            </div>
          </Section>

          <hr className="border-slate-700" />

          {/* Position & attributes */}
          <Section label="Position & attributes">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Position">
                <select value={form.position} onChange={(e) => set("position", Number(e.target.value))}>
                  {Object.entries(Position)
                    .filter(([, v]) => typeof v === "number")
                    .map(([k, v]) => (
                      <option key={v} value={v as number}>{k}</option>
                    ))}
                </select>
              </Field>
              <Field label="Preferred foot">
                <select value={form.preferredFoot} onChange={(e) => set("preferredFoot", e.target.value)}>
                  <option>Right</option>
                  <option>Left</option>
                  <option>Both</option>
                </select>
              </Field>
            </div>
          </Section>

          {/* Technical stats */}
          <TechnicalStats form={form} set={set} num={num} />

          {/* Scout rating */}
          <Section label="Scout rating">
            <div className="flex items-center gap-3">
              <span className="text-amber-500">★</span>
              <input
                type="range"
                min={1}
                max={10}
                step={0.1}
                value={form.scoutRating}
                onChange={(e) => set("scoutRating", num(e.target.value))}
                className="flex-1 accent-green-500"
              />
              <input
                type="number"
                min={1}
                max={10}
                step={0.1}
                value={form.scoutRating}
                onChange={(e) => set("scoutRating", num(e.target.value))}
                className="w-16 h-8 text-center rounded-md border border-slate-700 bg-slate-800 text-sm text-white outline-none focus:border-green-500"
              />
              <span className="text-xs text-slate-400 font-normal">/10</span>
            </div>
          </Section>

          {/* Risk & performance */}
          <Section label="Risk & performance">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Injury risk (0–10)">
                <input type="number" min={0} max={10} value={form.injuryRisk || ""} onChange={(e) => set("injuryRisk", num(e.target.value))} placeholder="e.g. 3" />
              </Field>
              <Field label="Performance level (0–10)">
                <input type="number" min={0} max={10} value={form.performanceLevel || ""} onChange={(e) => set("performanceLevel", num(e.target.value))} placeholder="e.g. 7" />
              </Field>
            </div>
          </Section>

          {/* Status */}
          <StatusSelector selectedStatus={selectedStatus} toggleStatus={toggleStatus} />

          {/* Error */}
          {mutationError && <p className="text-sm text-red-400">{mutationError}</p>}
        </div>

        {/* ---- Footer ---- */}
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-700">
          <button
            onClick={onClose}
            disabled={isMutating}
            className="h-9 px-4 rounded-md border border-slate-700 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isMutating}
            className="h-9 px-4 rounded-md bg-green-500 hover:bg-green-400 text-black text-sm font-semibold flex items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isMutating ? "Saving…" : "+ Add candidate"}
          </button>
        </div>

      </div>
    </div>
  );
}