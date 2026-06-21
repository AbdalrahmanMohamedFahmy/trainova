import { cn } from "@/lib/utils";

type Props = {
  title: string;
  subTitle?: string;
  value?: number;
  status: string;
};

export default function InfoCard({ title, subTitle, value, status }: Props) {
  // دالة لتحديد ألوان الـ Badge بناءً على النص القادم من المصفوفة
  const getStatusStyles = (status: string) => {
    const s = status.toLowerCase().trim();
    switch (s) {
      case "home":
      case "completed":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "away":
      case "scheduled":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "in progress":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  // دالة لتحديد نص العنوان فوق شريط التقدم (Dynamic Label)
  // إذا كان العنوان يحتوي على "FC" أو "Madrid" فهو مباراة، غير ذلك فهو تدريب
  const isMatch = title.toLowerCase().includes("fc") || title.toLowerCase().includes("madrid") || title.toLowerCase().includes("sc");
  const progressLabel = isMatch ? "Win Probability" : "Completion Rate";

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-thirdbg p-5 transition-all hover:border-slate-700 hover:shadow-2xl">
      {/* تأثير إضاءة خلفي يتغير لونه عند التحويم */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-500/5 blur-3xl transition-all group-hover:bg-blue-500/15" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-2 gap-4">
          <h1 className="text-lg font-bold tracking-tight text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-1">
            {title}
          </h1>
          <span 
            className={cn(
              "shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border",
              getStatusStyles(status)
            )}
          >
            {status}
          </span>
        </div>

        {subTitle && (
          <p className="text-xs text-slate-400 font-medium mb-6 flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-blue-500" />
            {subTitle}
          </p>
        )}

        <div className="space-y-3">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest">
            <span className="text-slate-500">{progressLabel}</span>
            <span className="text-slate-200 font-mono text-xs">{value}%</span>
          </div>
          
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800">
             {/* Progress Bar يدوي للتحكم الكامل في اللون */}
             <div 
               className={cn(
                 "h-full transition-all duration-500 ease-in-out",
                 status.toLowerCase() === "completed" ? "bg-emerald-500" : "bg-blue-500"
               )}
               style={{ width: `${value}%` }}
             />
          </div>
        </div>
      </div>
    </div>
  );
}