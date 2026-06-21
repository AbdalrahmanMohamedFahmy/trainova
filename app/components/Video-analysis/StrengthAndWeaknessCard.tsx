import { ShieldCheck, Swords, TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnalysisData {
  type: string;
  title: string;
  category: string;
  score: string | number;
  description: string;
  evidence: string[];
  recommendation?: string;
}

interface AnalysisProps {
  data: AnalysisData;
}

export default function AnalysisCard({ data }: AnalysisProps) {
  const isStrength = data.type === 'strength';
  
  // تحديد الألوان والأيقونات ديناميكياً
  const theme = {
    color: isStrength ? 'text-emerald-400' : 'text-rose-400',
    bgColor: isStrength ? 'bg-emerald-400/10' : 'bg-rose-400/10',
    borderColor: isStrength ? 'border-l-green-400' : 'border-l-red-400',
    Icon: isStrength ? ShieldCheck : Swords,
    ArrowIcon: isStrength ? TrendingUp : TrendingDown,
    tagColor: isStrength ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300',
    shadowHover: isStrength ? 'hover:shadow-[0_0_25px_-5px_rgba(16,185,129,0.3)]' : 'hover:shadow-[0_0_25px_-5px_rgba(244,63,94,0.3)]',
  };

  return (
<div className={cn(
  "card-base",
  "hover:-translate-y-1 hover:border-secondarybg",
  `border-2 ${theme.borderColor} ${theme.shadowHover}`
)}>      
      {/* Header: Title + Score */}
      <div className="flex justify-between items-start ">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${theme.bgColor} ${theme.color}`}>
            <theme.Icon size={24} />
          </div>
          <div>
            <h3 className=" font-bold text-lg">{data.title}</h3>
            <span className={`text-[10px] uppercase px-2 py-0.5 rounded-md font-bold ${theme.tagColor}`}>
              {data.category}
            </span>
          </div>
        </div>
        <div className={`flex items-center gap-1 font-bold ${theme.color}`}>
          <theme.ArrowIcon size={16} />
          <span>{data.score}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-secondarytx text-sm leading-relaxed opacity-80">
        {data.description}
      </p>

      {/* Evidence Section */}
      <div className="space-y-2">
        <h4 className="tactical-label">Evidence</h4>
        <ul className="space-y-1">
          {data.evidence.map((item: string, idx: number) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-secondarytx">
              <span className={`w-1 h-1 rounded-full ${isStrength ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendation Section */}
      {data.recommendation && (
        <div className="mt-2 p-3 bg-black/20 rounded-xl border border-white/5 flex gap-3">
          <Lightbulb className="text-amber-400 shrink-0" size={18} />
          <div>
            <p className="text-[10px] text-amber-400 font-bold uppercase">Recommendation</p>
            <p className="text-xs /90">{data.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}