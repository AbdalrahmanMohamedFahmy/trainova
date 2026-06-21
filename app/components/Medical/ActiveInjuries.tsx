import Link from "next/link"
import ActiveInjurie from "./ActiveInjurie"
import useGetPlayerInjury from "@/app/utils/hooks/medicalhooks/useGetPlayerInjury"
import { PositionLabel } from "@/app/types/medicalTypes"

const gradeToSeverity: Record<string, "Mild" | "Medium" | "Severe"> = {
  "1": "Mild",
  "2": "Medium",
  "3": "Severe",
};

export default function ActiveInjuries() {
  const {data:playerInjury}=useGetPlayerInjury()
  return (
    <div>
        <header className="flex items-center justify-between mb-4">
            <h2>Active Injuries - In Healing</h2>
            <Link href='medical/injury-records' className="text-success">View All Records</Link>
        </header>
    <div className="space-y-4">
    {
    playerInjury?.slice(0, 10).map((injury)=>
<ActiveInjurie
  key={injury.playerInjuryId}
  name={injury.userFullName}
  position={PositionLabel[1]} // fallback — no position on PlayerInjury DTO
  squadNumber={injury.playerNumber}
  isNew={injury.isNew}
  status={injury.status}
  severity={gradeToSeverity[injury.severtiyGrade] ?? "Medium"}
  injuryName={injury.injuryName}
  bodyPart={injury.bodyPart}
  cause={injury.cause}
   happenedDate={new Date(injury.happendAt)}
   expectedReturn={new Date(injury.expectedReturnDate)}
  recoveryProgress={Math.min(injury.recoveryPlanPhasesCount * 20, 100)}
/>
    )
}
</div>

</div>
  )
}
