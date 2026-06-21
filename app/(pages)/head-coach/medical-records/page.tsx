import ChartCard from "@/app/components/Head-coach/ChartCard";
import InjuredPlayer from "@/app/components/Head-coach/InjuredPlayer";
import UpcomingCheckup from "@/app/components/Head-coach/UpcomingCheckup";
import KPICard from "@/app/components/Video-analysis/KPICard";
import { Activity, HeartPulse, UserCheck, Users } from "lucide-react";
export const playersDummyData = [
  {id:1,
    src: "/cr.jpg",
    name: "Alessandro Romano",
    position: "RW",
    status: "Injured",
    availability: "Out 3 weeks",
    injuryName: "Ankle Sprain",
    injuryDate: "Feb 1, 2026",
    ExpectedReturn: "Feb 28, 2026",
    percentageOfRecovery: 65,
    degreeOfInjury: "Grade 2",
  },
  {id:2,
    src:"/cr.jpg",
    name: "Marco Rossi",
    position: "CM",
    status: "Recovering",
    availability: "Light Training",
    injuryName: "Hamstring Strain",
    injuryDate: "Jan 20, 2026",
    ExpectedReturn: "Feb 15, 2026",
    percentageOfRecovery: 80,
    degreeOfInjury: "Grade 1",
  },
  {id:3,
    src: "/cr.jpg",
    name: "Sergio Ramos",
    position: "CB",
    status: "Available",
    availability: "Full Training",
    injuryName: "Knee Inflammation",
    injuryDate: "Jan 5, 2026",
    ExpectedReturn: "Jan 25, 2026",
    percentageOfRecovery: 100,
    degreeOfInjury: "Minor",
  },
  {id:4,
    src: "/cr.jpg",
    name: "David Silva",
    position: "CAM",
    status: "Injured",
    availability: "Out 1 month",
    injuryName: "Groin Tear",
    injuryDate: "Feb 10, 2026",
    ExpectedReturn: "Mar 12, 2026",
    percentageOfRecovery: 40,
    degreeOfInjury: "Grade 3",
  },
];
export const kpiData = [
  {
    id: 1,
    title: "Injured",
    value: 3,
    description: "Active injuries",
    icon: Activity,
    color: "text-red-500",
    bgcolor: "bg-red-500/10",
  },
  {
    id: 2,
    title: "Recovering",
    value: 2,
    description: "Players in recovery",
    icon: HeartPulse,
    color: "text-amber-500",
    bgcolor: "bg-amber-500/10",
  },
  {
    id: 3,
    title: "Available",
    value: 18,
    description: "Ready to play",
    icon: UserCheck,
    color: "text-green-500",
    bgcolor: "bg-green-500/10",
  },
  {
    id: 4,
    title: "Total Players",
    value: 23,
    description: "Registered squad",
    icon: Users,
    color: "text-activetx",
    bgcolor: "bg-activebg",
  },
];
const UpcomingCheckupData = [
  {
    id: 1,
    src: "/cr.jpg",
    name: "Ahmed Hassan",
    injuryName: "Hamstring Strain",
    checkupDate: "2026-02-25",
  },
  {
    id: 2,
    src: "/cr.jpg",
    name: "Carlos Mendes",
    injuryName: "Ankle Sprain",
    checkupDate: "2026-03-02",
  },
  {
    id: 3,
    src: "/cr.jpg",
    name: "Luka Petrovic",
    injuryName: "Knee Ligament Tear",
    checkupDate: "2026-03-10",
  },
  {
    id: 4,
    src: "/cr.jpg",
    name: "Omar Al-Sayed",
    injuryName: "Shoulder Dislocation",
    checkupDate: "2026-02-28",
  },
];
export default function MedicalRecords() {
  return (
    <div className="p-4 space-y-8">
      <header>
        <h2>Medical Records</h2>
        <p>Track injuries, recovery plans, and player health </p>
      </header>
      <main className="space-y-4">
        <div className="grid grid-cols-12  gap-4">
          {kpiData.map((item) => {
            return (
              <KPICard
                key={item.id}
                title={item.title}
                description={item.description}
                value={item.value}
                Icon={item.icon}
                color={item.color}
                bgcolor={item.bgcolor}
              />
            );
          })}
        </div>
             <div>

        <ChartCard></ChartCard>
      </div>

      <div className="space-y-4 p-4 rounded-xl bg-secondarybg">
          <h2>Injury Players</h2>
          {
playersDummyData.map((player)=>{
            return (
              <InjuredPlayer
                key={player.id} 
                src={player.src}
                name={player.name}
                position={player.position}
                status={player.status}
                availability={player.availability}
                injuryName={player.injuryName}
                injuryDate={player.injuryDate}
                ExpectedReturn={player.ExpectedReturn}
                percentageOfRecovery={player.percentageOfRecovery}
                degreeOfInjury={player.degreeOfInjury}
              />
            );
})
          }
      </div>
      <div className="space-y-4 p-4 rounded-xl bg-secondarybg">
          <h2>Upcoming Checkups</h2>
          {
UpcomingCheckupData.map((player)=>{
            return (
              <UpcomingCheckup
                key={player.id} 
                src={player.src}
                name={player.name}
                injuryName={player.injuryName}
                checkupDate={player.checkupDate}
              />
            );
})
          }
      </div>
      </main>
 
    </div>
  );
}
