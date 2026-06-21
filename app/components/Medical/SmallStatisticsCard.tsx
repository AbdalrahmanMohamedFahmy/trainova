import { SquadStats } from "../../types/medicalTypes";
export default function SmallStatisticsCard({ title, value, color }: SquadStats) {
  return (
    <div className={`${color} card items-center text-center`}>
      <h1 className={`text-2xl font-bold `}>{value} </h1>
      <p className={`${color}`}>{title}</p>
    </div>
  )
}
