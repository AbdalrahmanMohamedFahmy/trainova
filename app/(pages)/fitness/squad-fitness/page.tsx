"use client";
import { useState } from "react";
import SearchBox from "@/app/components/SearchBox";
import FitnessPlayerCard from "@/app/components/Fitness/FitnessPlayerCard";
import { useFitnessAnalytics } from "@/features/fitness/hooks";
import { PositionFlag } from "@/app/types/medicalTypes";
import PlayersHealthCards from "@/app/components/Medical/PlayersHealthCards";
const positionOptions = [
  { label: "All", value: undefined as PositionFlag | undefined },
  { label: "Goalkeeper", value: 1 as PositionFlag },
  { label: "Defender", value: 2 as PositionFlag },
  { label: "Midfielder", value: 32 as PositionFlag },
  { label: "Winger", value: 128 as PositionFlag },
  { label: "Forward", value: 512 as PositionFlag },
]

const positions = [
  { name: "GK", value: 1 },
  { name: "CB", value: 2 },
  { name: "LB", value: 4 },
  { name: "RB", value: 8 },
  { name: "CDM", value: 16 },
  { name: "CM", value: 32 },
  { name: "CAM", value: 64 },
  { name: "RW", value: 128 },
  { name: "LW", value: 256 },
  { name: "ST", value: 512 },]

export default function SquadFitness() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useFitnessAnalytics({ SearchName: search || undefined });
if(!data)return <div>loading</div>
  return (
    <div className="space-y-6">
      <header className="flex flex-col lg:flex-row justify-between">
        <div>
          <h1>Squad Fitness</h1>
          <p>Fitness status and metrics for all players</p>
        </div>
        <SearchBox placeholder="Search players..." onSearch={setSearch} />
      </header>

       <div>
              {positions.map((position) => (
                <PlayersHealthCards key={position.name} postion={position.value} name={position.name} />
              ))}
            </div>
    </div>
  );
}
