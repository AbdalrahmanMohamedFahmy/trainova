// components/CircularProgress.tsx

interface Props {
  value: number;       // النسبة المئوية (مثلاً 62)
  size?: number;       // قطر الدائرة
  strokeWidth?: number; // سمك الخط
  color?: string;      // لون التقدم
  label?: string;      // النص أسفل الدائرة
}

export default function CircularProgress({ 
  value, 
  size = 80, 
  strokeWidth = 6, 
  color = "text-emerald-500", 
  label 
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* الدائرة الخلفية (الرمادية) */}
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="/10"
          />
          {/* دائرة التقدم الملونة */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            style={{ 
                strokeDashoffset: offset,
                transition: "stroke-dashoffset 0.5s ease-in-out" 
            }}
            strokeLinecap="round"
            className={`${color}`}
          />
        </svg>
        
        {/* الرقم في المنتصف */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className=" font-bold text-sm">{value}</span>
        </div>
      </div>
      
      {/* العنوان (اختياري) */}
      {label && <span className="   ">{label}</span>}
    </div>
  );
}