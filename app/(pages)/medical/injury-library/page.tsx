'use client'
import MuscleInjuriesCard from '@/app/components/Medical/MuscleInjuriesCard'
import type { InjuryType } from '@/app/types/medicalTypes'
import useGetInjurys from '@/app/utils/hooks/medicalhooks/useGetInjurys'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const Filters = ["All", "Muscular", "Bone", "Joint", "Ligament", "Other"] as const



export default function InjuryLibrary() {
  const pathname = usePathname()
  const [activeFilter, setActiveFilter] = useState<InjuryType | "">("")
  const [searchTerm, setSearchTerm] = useState("")
  const { data } = useGetInjurys({ InjuryType: activeFilter, SearchTerm: searchTerm })
  return (
    <div >
      <header className='flex flex-col gap-4 mb-6'>
        <div className='flex justify-between items-center'>
          <h1>Injury Library</h1>
          <Link href={`${pathname}/new-injury`} className='btn-primary flex w-fit'>
            <Plus />
            <span>New Record</span>
          </Link>
        </div>
        <div>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
  
           className="w-full bg-white/10 text-white px-10 py-2 rounded-md outline-none"
            placeholder="Search injury name..." />

        </div>
        <div className="filters
        flex gap-2">
          {Filters.map((type) => (
            <button key={type} className={activeFilter === type ? 'badge badge-success' : 'badge badge-secondary'} onClick={() => type === "All" ? setActiveFilter("") : setActiveFilter(type)}>
              {type}
            </button>
          ))}
        </div>
      </header>

      <div className='flex flex-col gap-4'>
        {data?.map((injury) => (
          <MuscleInjuriesCard key={injury.id} id={injury.id} name={injury.name} injuryType={injury.injuryType} description={injury.description} averageRecoveryTimeInDayes={injury.averageRecoveryTimeInDayes} />
        ))}
      </div>
    </div>
  )
}
