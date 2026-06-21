export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[13px] text-slate-400">{label}</label>
      <div className="[&_input]:w-full [&_input]:h-9 [&_input]:px-2.5 [&_input]:rounded-md [&_input]:border [&_input]:border-slate-700 [&_input]:bg-slate-800 [&_input]:text-[13px] [&_input]:text-white [&_input]:outline-none [&_input:focus]:border-green-500 [&_select]:w-full [&_select]:h-9 [&_select]:px-2.5 [&_select]:rounded-md [&_select]:border [&_select]:border-slate-700 [&_select]:bg-slate-800 [&_select]:text-[13px] [&_select]:text-white [&_select]:outline-none [&_select:focus]:border-green-500">
        {children}
      </div>
    </div>
  );
}