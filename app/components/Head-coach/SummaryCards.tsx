import KPICard from "@/app/components/Video-analysis/KPICard";
import { 
  Target,      // لـ Pass Accuracy (دقة الهدف)
  CircleDot,   // لـ Shots on Target (نقطة التسديد)
  PieChart,    // لـ Possession (نسبة الاستحواذ)
  Trophy, 
} from "lucide-react";

const playingStyleData = [
  {
    id: 1,
    title: "Pass Accuracy",
    value: "84%",
    description: "Successful passes",
    Icon: Target, // أيقونة الهدف تعبر عن الدقة
    color: "text-emerald-400", // الأخضر يدل على النجاح والدقة
    bgcolor: "bg-emerald-400/10",
  },
  {
    id: 2,
    title: "Avg Goals/match",
    value: "2.4",
    description: "Goals per match",
    Icon: Trophy, // الكأس يعبر عن التسجيل والفوز
    color: "text-amber-400", // الذهبي للأهداف والإنجازات
    bgcolor: "bg-amber-400/10",
  },
  {
    id: 3,
    title: "Shots on Target",
    value: "58",
    description: "Total shots",
    Icon: CircleDot, // تعبر عن الكرة الموجهة للمرمى
    color: "text-blue-400", // الأزرق للبيانات الإحصائية
    bgcolor: "bg-blue-400/10",
  },
  {
    id: 4,
    title: "Possession",
    value: "62%",
    description: "Avg possession",
    Icon: PieChart, // الرسم البياني الدائري هو الأنسب للاستحواذ
    color: "text-purple-400", // البنفسجي للسيطرة والاستحواذ
    bgcolor: "bg-purple-400/10",
  },
];
export default function SummaryCards() {
  return (
      <div className="main">
        <div className="grid grid-cols-8 gap-4">
          {playingStyleData.map((item) => (
            <div className="col-span-2" key={item.id}>
              <KPICard
                title={item.title}
                description={item.description}
                value={item.value}
                Icon={item.Icon}
                color={item.color}
                bgcolor={item.bgcolor}
              />
            </div>
          ))}
        </div>
      </div>
        

  );
}
