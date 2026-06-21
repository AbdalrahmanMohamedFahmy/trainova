import { Dumbbell, AlertCircle } from "lucide-react";
import SummaryCards from "../../components/Head-coach/SummaryCards";
import { TeamScoringChart } from "../../components/Head-coach/Test";
import Card from "../../components/Head-coach/Card";
import StatisticsCard from "@/app/components/StatisticsCard";
const matchesData = [
  {
    id: 1,
    title: "FC Barcelona",
    status: "home",
    subTitle: "Feb 10, 2026",
    value: 29, // ربما تعبر عن نقاط القوة أو عدد التسديدات
    color: "text-blue-500",
  },
  {
    id: 2,
    title: "Real Madrid",
    status: "away",
    subTitle: "Feb 15, 2026",
    value: 31,
    color: "text-white",
  },
  {
    id: 3,
    title: "Al Ahly SC",
    status: "home",
    subTitle: "Feb 22, 2026",
    value: 25,
    color: "text-red-600",
  },
  {
    id: 4,
    title: "Manchester City",
    status: "away",
    subTitle: "Mar 01, 2026",
    value: 35,
    color: "text-sky-400",
  },
];
const trainingPlansData = [
  {
    id: 1,
    title: "Tactical Session",
    status: "Completed",
    value: 92,
  },
  {
    id: 2,
    title: "Strength & Conditioning",
    status: "In Progress",
    value: 45,
  },
  {
    id: 3,
    title: "Defensive Drills",
    status: "Completed",
    value: 100,
  },
  {
    id: 4,
    title: "Goalkeeper Positioning",
    status: "Scheduled",
    value: 0,
  }
];
const StatisticsCardData = [
  {
    id: 1,
    icon: <Dumbbell />,
    iconColor: "text-orange-500",
    bgIconColor: "bg-orange-500/20",
    title: "Fitness Level",
    value: "90%",
    change: "+8%",
  },
  {
    id: 2,
    icon: <AlertCircle />,
    iconColor: "text-red-500",
    bgIconColor: "bg-red-500/20",
    title: "Injured Players",
    value: "3",
    change: "-2",
  }
];
export default function Dashboard() {
  return (
    <div className="">
      <div className="bg-secondarybg p-6 mb-4 flex justify-between ">
        <div>
          <h1 >Head Coach Dashboard </h1>
          <p className="p">
            Monitor team performance, training plans, and department status
          </p>
        </div>
      </div>
      <div className="px-8 space-y-4">
        <div className="grid grid-cols-12 gap-6">
          {StatisticsCardData.map((item) => {
            return (
              <div key={item.id} className="col-span-6">  
                <StatisticsCard
                  icon={item.icon}
                  iconColor={item.iconColor}
                  title={item.title}
                  value={item.value}
                  change={item.change}
                  bgIconColor={item.bgIconColor}
                ></StatisticsCard>
              </div>
            );
          })}
        </div>
        <div className="summary card-base">
          <div>
            <h2 className="text-xl font-semibold">Match Analysis Summary</h2>
            <p className="text-secondarytx/40 text-sm">
              Team performance metrics and scoring analytics{" "}
            </p>
          </div>
          <div className="filltars flex items-center gap-4">
            <h3 className="mr-4">Data Range:</h3>
            <span className="hover:cursor-pointer bg-thirdbg  px-4 py-2 rounded-xl">
              Last Match
            </span>
            <span className="hover:cursor-pointer   px-4 py-2 rounded-xl bg-blue-600/20 text-blue-500">
              Last 5 Matchs
            </span>
            <span className="hover:cursor-pointer bg-thirdbg  px-4 py-2 rounded-xl">
              Last 10 Matchs
            </span>
          </div>
          <SummaryCards></SummaryCards>
          <TeamScoringChart></TeamScoringChart>
     
        </div>
            <div className="grid grid-cols-12 gap-4 ">
           <div className="col-span-6 card-base "> 
            <h1>Upcoming Matches</h1>
            {matchesData.map((item) => {
              return (
                <Card
                  key={item.id}
                  title={item.title}
                  subTitle={item.subTitle}
                  value={item.value}
                  status={item.status}
                ></Card>
              );
            })}
          </div>
           <div className="col-span-6 card-base "> 
            <h1>Training Plans</h1>
            {trainingPlansData.map((item) => {
              return (
                <Card
                  key={item.id}
                  title={item.title}
                  value={item.value}
                  status={item.status}
                ></Card>
              );
            })}
          </div>
         </div>
      </div>
    </div>
  );
}
