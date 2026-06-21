'use client'
import ActiveInjuries from '@/app/components/Medical/ActiveInjuries';
import CircularProgressChart from '@/app/components/Medical/CircularProgressChart';
import { ProgressBar } from '@/app/components/ProgressBar';
import StatisticsCard from '@/app/components/StatisticsCard';
import useGetCountOver from '@/app/utils/hooks/medicalhooks/useGetCountOver';
import useGetMedicalAnalytics from '@/app/utils/hooks/medicalhooks/useGetMedicalAnalytics';
import useGetTrendInjury from '@/app/utils/hooks/medicalhooks/useGetTrendInjury';
import { AlertCircle, Dumbbell } from 'lucide-react';

export default function Dashboard() {
  const {data}=useGetCountOver()
  const {data:medicalAnalytics}=useGetMedicalAnalytics()
const {data:trendInjury}=useGetTrendInjury()
const maxCount = Math.max(
  ...trendInjury?.monthsInjuries.map(item => item.count) ?? [0]
);
const minCount = Math.min(
  ...trendInjury?.monthsInjuries.map(item => item.count) ?? [0]
);
 const statisticsCardData = [
    {
      id: 1,
      title: "Active (In healing)",
      value: data?.activeInHealing ?? 0,
      change: `+${
        data?.activeInHealingIncrease ?? 0
      } this week`,
      icon: <Dumbbell />,
      iconColor: "text-orange-500",
      bgIconColor: "bg-orange-500/20",
    },

    {
      id: 2,
      title: "Players Injured",
      value:
        data?.currentlyInjuredCount ?? 0,
      change: `+${
        data?.totalMonitoredIncrease ?? 0
      }`,
      icon: <AlertCircle />,
      iconColor: "text-red-500",
      bgIconColor: "bg-red-500/20",
    },

    {
      id: 3,
      title: "Recovered (Ended)",
      value: data?.recoveredEnded ?? 0,
      change: `+${
        data?.recoveredEndedIncrease ?? 0
      }`,
      icon: <AlertCircle />,
      iconColor: "text-green-500",
      bgIconColor: "bg-green-500/20",
    },

    {
      id: 4,
      title: "New Injuries",
      value: data?.newInjuries ?? 0,
      change: `+${
        data?.newInjuriesIncrease ?? 0
      }`,
      icon: <AlertCircle />,
      iconColor: "text-yellow-500",
      bgIconColor: "bg-yellow-500/20",
    },
  ];


  return (
    <div className='space-y-6'>
      <header className="space-y-4 flex flex-col lg:flex-row justify-between  ">
        <div>
          <h1>Medical Dashboard</h1>
          <p> Squad health overview — manage injuries, recovery plans, and checkups   </p>
        </div>
        <div className="actions space-x-4 space-y-4">
          <button className='btn-secondary'>Export Report</button>
          <button className='btn-primary ' >Record New Injury</button>
        </div>
      </header>
      <div className='grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-4'>
        {
          statisticsCardData.map((item) => (
            <div key={item.id} className="col-span-2 ">

              <StatisticsCard
                icon={item.icon}
                iconColor={item.iconColor}
                title={item.title}
                value={item.value}
                change={item.change}
                bgIconColor={item.bgIconColor}
              />
            </div>

          ))
        }
      </div>
      <div className="grid grid-cols-9  lg:grid-cols-12 gap-4">

        <div className='col-span-9'>
          <ActiveInjuries />
        </div>

        <div className=" hidden lg:block lg:col-span-3 space-y-5">
          <div className='card space-y-3'>
            <header>
              <h4>Squad Health Overview</h4>
              <p>{medicalAnalytics?.general.totalPlayers ?? 0} players</p>
            </header>
            <hr />
            <div>
              <CircularProgressChart
                label="Squad Health"
                data={[
                  {
                    name: "Fully Fit",
                    value: medicalAnalytics?.general.totalHealthy ?? 0,
                    color: "#3b82f6",
                  },
                  {
                    name: "Injured",
                    value: medicalAnalytics?.general.totalInjured ?? 0,
                    color: "#f59e0b",
                  },
                ]}
              />
            </div>
          </div>
          <div className='card space-y-3'>
            <header>
              <h4>By Injury Type</h4>
            </header>
            <hr />
            <div>
              <ProgressBar label='Muscle' value={medicalAnalytics?.type.muscular ?? 0} />
              <ProgressBar label='Joint' value={medicalAnalytics?.type.joint ?? 0} />
              <ProgressBar label='Bone' value={medicalAnalytics?.type.bone ?? 0} />
              <ProgressBar label='Ligament' value={medicalAnalytics?.type.ligament ?? 0} />
              <ProgressBar label='Other' value={medicalAnalytics?.type.other ?? 0} />
            </div>
          </div>
          <div className='card space-y-3'>
            <header>
              <h4>By Cause</h4>
            </header>
            <hr />
            <div>
             <ProgressBar label='Collision' value={medicalAnalytics?.cause.collision ?? 0} />
               <ProgressBar label='Match' value={medicalAnalytics?.cause.match ?? 0} />
               <ProgressBar label='OverUse' value={medicalAnalytics?.cause.overUse ?? 0} />
               <ProgressBar label='Training' value={medicalAnalytics?.cause.training ?? 0} />
               <ProgressBar label='Unknown / Other' value={medicalAnalytics?.cause.unknown ?? 0} />
            </div>
          </div>
          <div className='card space-y-3'>
            <header>
              <h4>Today&apos;s Checkups</h4>
              <p>Feb 12, 2026</p>
            </header>
            <hr />
            <div>
              <div className='flex  items-start gap-4'>
                <div className="time card-glass">10</div>
                <div>
                  <span>Daivd Silva</span>
                  <p>physiotherapy.Hamstring follow-up</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className='card flex flex-col gap-4 '>
        <header className='flex justify-between items-center'>
          <h4>Monthly Injury Trend</h4>
          <p>This Season</p>
        </header>
        <div className='flex justify-between '>
          {trendInjury?.monthsInjuries.map((item, index)=>(  
            <div key={index} className='card-glass justify-center'>
            <p>{item.month}</p>
            <p>{item.count}</p>
        
            </div>))
        }
        </div>
    <div className='flex justify-center'>
          <div className='flex gap-16'>
          <div className="card-glass"><p>Season Total {trendInjury?.totalPlayerInjuries}</p></div>
          <div className="card-glass"><p>Peak Month: {maxCount}</p></div>
          <div className="card-glass"><p>Best Month: {minCount}</p></div>
        </div>
    </div>
      </div>
    </div>
  )
}
