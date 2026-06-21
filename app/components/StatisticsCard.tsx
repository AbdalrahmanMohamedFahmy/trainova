import { cn } from '@/lib/utils';
import React from 'react'
type Props = {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  change: string;
  iconColor: string;
  bgIconColor: string;
}
export default function StatisticsCard({ icon, title, value, change, iconColor, bgIconColor }: Props) {
  return (
    <div className="card hover-glow-white">
      <div className="flex justify-between items-center">
        <h1 className={iconColor}>{value}</h1>
        <div  className={cn(bgIconColor, iconColor, "p-3 rounded-xl ")}>

          {icon}            
          
            </div>
      </div>
      <p >{title}</p>
      <p className={cn(iconColor, "opacity-80")}>{change}</p>
    </div>

  )
}
