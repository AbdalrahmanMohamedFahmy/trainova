export function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-medium tracking-wide uppercase text-slate-400 mb-2.5">{label}</p>
      {children}
    </div>
  );
}