'use client'

import MuscleInjuriesCard from '@/app/components/Medical/MuscleInjuriesCard'
import SearchBox from '@/app/components/SearchBox'
import useGetPlayersInjurys from '@/app/utils/hooks/medicalhooks/useGetPlayersInjurys'
import useGetPlayerInjury from '@/app/utils/hooks/medicalhooks/useGetPlayerInjury'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useMemo } from 'react'

const filterTabs = [
  { id: 1, name: "All", key: undefined as string | undefined },
  { id: 2, name: "InHealing", key: "InHealing" },
  { id: 3, name: "InRecovery", key: "InRecovery" },
  { id: 4, name: "Ended", key: "Ended" },
  { id: 5, name: "New", key: "isNew" },
]

export default function InjuryRecords() {
  const pathname = usePathname()
  const [activeFilter, setActiveFilter] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")

  // Filtered query — only send Status filter when a specific status tab is active
  const statusFilter = activeFilter > 1 && filterTabs[activeFilter - 1].key !== "isNew"
    ? filterTabs[activeFilter - 1].key as "InHealing" | "InRecovery" | "Ended"
    : undefined
  const isNewFilter = activeFilter === 5 ? true : undefined

  const { data: filteredRecords, isLoading } = useGetPlayersInjurys({
    Status: statusFilter,
    IsNew: isNewFilter,
    ...(searchTerm ? { SortColumn: "PlayerName" } : {}),
  })

  const { data: allRecords } = useGetPlayerInjury()

  // Counts per filter tab from the full dataset
  const counts = useMemo(() => {
    const all = allRecords ?? []
    return {
      all: all.length,
      inHealing: all.filter(r => r.status === "InHealing").length,
      inRecovery: all.filter(r => r.status === "InRecovery").length,
      ended: all.filter(r => r.status === "Ended").length,
      isNew: all.filter(r => r.isNew).length,
    }
  }, [allRecords])

  const displayData = searchTerm
    ? (allRecords ?? []).filter(r =>
        r.userFullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.injuryName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : filteredRecords

  return (
    <div>
      <div>
        <header className='flex flex-col gap-4 mb-6'>
          <div className='flex justify-between items-center'>
            <h1>Injury Records</h1>
            <Link href={`${pathname}/add-record`} className='btn-primary flex w-fit'>
              <Plus />
              <span>New Record</span>
            </Link>
          </div>
          <div>
            <SearchBox
              className='w-full'
              placeholder="Search by player or injury..."
              onSearch={setSearchTerm}
            />
          </div>
          <div className="filters flex gap-2">
            {filterTabs.map((filter) => {
              let count = 0
              if (filter.key === undefined) count = counts.all
              else if (filter.key === "isNew") count = counts.isNew
              else if (filter.key === "InHealing") count = counts.inHealing
              else if (filter.key === "InRecovery") count = counts.inRecovery
              else if (filter.key === "Ended") count = counts.ended
              return (
                <button
                  key={filter.id}
                  className={activeFilter === filter.id ? 'badge badge-success' : 'badge badge-secondary'}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.name} <span>({count})</span>
                </button>
              )
            })}
          </div>
        </header>

        <div className='flex flex-col gap-4'>
          {isLoading && <p className="text-muted-foreground">Loading...</p>}
          {displayData?.map((injury) => (
            <MuscleInjuriesCard
              key={injury.playerInjuryId}
              id={injury.injuryId}
              name={injury.tShirtName}
              description={injury.injuryDescription}
              averageRecoveryTimeInDayes={injury.averageRecoveryTimeInDayes}
              injuryType={injury.injuryType}
              playerInjuryId={injury.playerInjuryId}
            />
          ))}
          {displayData?.length === 0 && !isLoading && (
            <p className="text-muted-foreground">No injury records found.</p>
          )}
        </div>
      </div>
    </div>
  )
}
