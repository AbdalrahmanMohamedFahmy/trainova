import { Section } from "./Section";
import { STATUS_OPTIONS } from "./Constants";

interface StatusSelectorProps {
  selectedStatus: number;
  toggleStatus: (flag: number) => void;
}

export function StatusSelector({ selectedStatus, toggleStatus }: StatusSelectorProps) {
  return (
    <Section label="Initial status">
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map(({ flag, label, color }) => {
          const active = (selectedStatus & flag) === flag;
          return (
            <button
              key={flag}
              type="button"
              onClick={() => toggleStatus(flag)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium transition-all
                ${active ? color : "border-slate-700 text-slate-500 hover:border-slate-500"}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full bg-current ${active ? "opacity-100" : "opacity-30"}`} />
              {label}
            </button>
          );
        })}
      </div>
    </Section>
  );
}