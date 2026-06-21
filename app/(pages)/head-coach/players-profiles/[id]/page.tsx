import PlayerProfileCard from "@/app/components/Head-coach/PlayerProfileCard";

export const player = 
  {
    id: 1,
    src: "/cr.jpg",
    name: "Ahmed Hassan",
    position: "Forward",
    age: 26,
    status: "Available",
    rating: 8.4,
    height: 182,
    weight: 76,
    goals: 14,
    minutesPlayed: 1980,
  }


export default function PlayerProfilePage() {
  return (
    <div className="p-4">
                    <PlayerProfileCard
                    key={player.id}
                    src={player.src}
                    name={player.name}
                    position={player.position}
                    age={player.age}
                    status={player.status}
                    rating={player.rating}
                    height={player.height}
                    weight={player.weight}
                    goals={player.goals}
                    minutesPlayed={player.minutesPlayed}
                    ></PlayerProfileCard>
    </div>
  )
}
