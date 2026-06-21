import { type SquadHealthProfile } from "@/app/types/medicalTypes"
import PlayerHealthCard from "./PlayerHealthCard"
import useGetMedicalAnalytics from "@/app/utils/hooks/medicalhooks/useGetMedicalAnalytics"

export default function PlayersHealthCards({ postion, name }: { postion: number, name?: string }) {
  const { data } = useGetMedicalAnalytics({
    Position: postion,
  })

  const positionGroup = data?.squadHealthProfiles?.find(p => p.position === postion)
  const players: SquadHealthProfile[] = positionGroup?.players ?? []

  return (
    <div>
      <div>
        <div className='flex items-center gap-4 mt-6'>
          <p>{name || "Position"}</p>
          <hr className='w-full' />
          <p className='badge badge-secondary'>{players.length} players</p>
        </div>
      </div>
      <div className='grid grid-cols-12 gap-3'>
        {players.map((player: SquadHealthProfile) => (
          <div
            key={player.playerId}
            className="col-span-6 md:col-span-4 lg:col-span-3 h-full"
          >
            <PlayerHealthCard player={player} />
          </div>
        ))}
      </div>
    </div>
  )
}
