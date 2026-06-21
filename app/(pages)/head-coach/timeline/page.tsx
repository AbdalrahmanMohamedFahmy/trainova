import Calendar from '@/app/components/Calendar'
import React from 'react'

export default function Timeline() {
  return (
    <div className='grid grid-cols-12 gap-8 p-8'>
      <div className="col-span-10">
        <Calendar />
      </div>
      <div className="col-span-2">
        <div className='card-base'>
          <h2>Legend</h2>
          <div>Match Day</div>
          <div>Match Day</div>
          <div>Match Day</div>
          <div>Match Day</div>
        </div>
      </div>
    </div>
  )
}
