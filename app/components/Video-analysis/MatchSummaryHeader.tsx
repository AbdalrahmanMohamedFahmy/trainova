import HeaderOfReaportPage from "@/app/components/Video-analysis/headerOfReaportPage";
import KPICard from "@/app/components/Video-analysis/KPICard";
import {
  Trophy, // لأسلوب اللعب (Playing Style)
  LayoutGrid, // للتشكيل (Formation)
  CircleDot, // للاستحواذ (Possession)
  Target, // للدقة (Pass Accuracy)
  ArrowsUpFromLine, // لارتفاع الضغط (Press Height)
} from "lucide-react";
import MatchNavigation from "./VideoAnalysisNav";

const playingStyleData = [
  {
    id: 1,
    title: "Playing Style",
    value: "Possession Based",
    description: "Team Philosophy",
    Icon: Trophy,
    color: "text-amber-400",
    bgcolor: "bg-amber-400/10",
  },
  {
    id: 2,
    title: "Formation",
    value: "4-3-3",
    description: "Standard Setup",
    Icon: LayoutGrid,
    color: "text-blue-400",
    bgcolor: "bg-blue-400/10",
  },
  {
    id: 3,
    title: "Possession",
    value: "62%",
    description: "↑8% vs avg",
    Icon: CircleDot,
    color: "text-purple-400",
    bgcolor: "bg-purple-400/10",
  },
  {
    id: 4,
    title: "Pass Accuracy",
    value: "89%",
    description: "Short passing focus",
    Icon: Target,
    color: "text-emerald-400",
    bgcolor: "bg-emerald-400/10",
  },
  {
    id: 5,
    title: "Press Height",
    value: "45m",
    description: "Defensive Line Height",
    Icon: ArrowsUpFromLine,
    color: "text-rose-400",
    bgcolor: "bg-rose-400/10",
  },
];
export default function MatchSummaryHeader() {
  return (
    <div className="space-y-8">
      <HeaderOfReaportPage />
      <div className="main">
        <div className="grid grid-cols-10 gap-4">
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
        
    <MatchNavigation matchId='1'></MatchNavigation>

    </div>
  );
}
