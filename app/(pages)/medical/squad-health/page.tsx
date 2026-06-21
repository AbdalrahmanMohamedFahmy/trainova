'use client'

import SmallStatisticsCard from '@/app/components/Medical/SmallStatisticsCard'
import SearchBox from '@/app/components/SearchBox'
import { Plus } from 'lucide-react'
import Link from 'next/link'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import PlayersHealthCards from '@/app/components/Medical/PlayersHealthCards'
import useGetMedicalAnalytics from '@/app/utils/hooks/medicalhooks/useGetMedicalAnalytics'
import { useState } from 'react'
import type { InjuryStatus, PositionFlag } from '@/app/types/medicalTypes'

const statusOptions: InjuryStatus[] = [ "InHealing", "InRecovery", "Ended" ]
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
  { name: "ST", value: 512 },
]

export default function SquadHealth() {
  const [searchName, setSearchName] = useState("")
  const [injuryStatusFilter, setInjuryStatusFilter] = useState<InjuryStatus | undefined>(undefined)
  const [positionFilter, setPositionFilter] = useState<PositionFlag | undefined>(undefined)

  const { data: analytics } = useGetMedicalAnalytics({
    SearchName: searchName || undefined,
    InjuryStatus: injuryStatusFilter,
    Position: positionFilter,
  })

  const g = analytics?.general

  const squadStats = [
    { id: 1, title: "Total Squad", value: g?.totalPlayers ?? 0, color: "text-white" },
    { id: 2, title: "Fully Fit", value: g?.totalHealthy ?? 0, color: "text-success" },
    { id: 3, title: "Injured", value: g?.totalInjured ?? 0, color: "text-warning" },
    { id: 4, title: "New Cases", value: g?.totalIsNew ?? 0, color: "text-info" },
    { id: 5, title: "Returning Cases", value: g?.totalIsNotNew ?? 0, color: "text-white" },
    {
      id: 6,
      title: "Availability Rate",
      value: g && g.totalPlayers > 0
        ? `${Math.round((g.totalHealthy / g.totalPlayers) * 100)}%`
        : "0%",
      color: "text-white",
    },
  ]

  return (
    <div>
      <header className='flex flex-col gap-4 mb-6'>
        <div className='flex justify-between items-center'>
          <div>
            <h1 className='text-2xl font-bold'>Squad Health</h1>
            <p className='text-muted-foreground'>
              Full squad medical overview — injury status grouped by position
            </p>
          </div>

          <Link
            href={`injury-records/add-record`}
            className='btn-primary flex w-fit items-center gap-2'
          >
            <Plus size={18} />
            <span>New Record</span>
          </Link>
        </div>
      </header>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {squadStats.map((stat) => (
          <SmallStatisticsCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            color={stat.color}
          />
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <SearchBox
          className='w-full'
          placeholder='Search players...'
          onSearch={setSearchName}
        />

        {/* Status Filter */}
        <Select
          value={injuryStatusFilter ?? "all"}
          onValueChange={(val) => setInjuryStatusFilter(val === "all" ? undefined : val as InjuryStatus)}
        >
          <SelectTrigger className="w-full md:max-w-52">
            <SelectValue placeholder="Status" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Status</SelectLabel>
              <SelectItem value="all">All</SelectItem>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {/* Position Filter */}
        <Select
          value={positionFilter?.toString() ?? "all"}
          onValueChange={(val) => setPositionFilter(val === "all" ? undefined : Number(val) as PositionFlag)}
        >
          <SelectTrigger className="w-full md:max-w-52">
            <SelectValue placeholder="Position" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Position</SelectLabel>
              <SelectItem value="all">All</SelectItem>
              {positionOptions.filter(p => p.value !== undefined).map((pos) => (
                <SelectItem key={pos.value} value={String(pos.value)}>
                  {pos.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div>
        {positions.map((position) => (
          <PlayersHealthCards key={position.name} postion={position.value} name={position.name} />
        ))}
      </div>
    </div>
  )
}
