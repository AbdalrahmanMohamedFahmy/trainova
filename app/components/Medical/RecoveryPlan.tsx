import { cn } from "@/lib/utils"
import { ProgressBar } from '../ProgressBar'

const statusStylesDiv: Record<string, string> = {
    "InHealing": "bg-warning/30 text-warning",
    "InRecovery": "bg-info/12 text-info",
    "Ended": "bg-success/12 text-success",
}

const statusStylesBorder: Record<string, string> = {
    "InHealing": "border border-l-3 border-l-warning hover:border-warning",
    "InRecovery": "border border-l-3 border-l-info hover:border-info",
    "Ended": "border border-l-3 border-l-success hover:border-success",
}

const severityStyle: Record<string, string> = {
    "Mild": "text-info bg-info/12",
    "Medium": "text-warning bg-warning/12",
    "Severe": "text-danger bg-danger/12",
}

interface RecoveryPlanProps {
  name: string;
  position: string;
  squadNumber: number;
  isNew: boolean;
  status: string;
  severity: string;
  injuryName: string;
  bodyPart: string;
  cause: string;
  happenedDate: string;
  expectedReturn: string;
  recoveryProgress: number;
}

export default function RecoveryPlan({ name, position, squadNumber, isNew, status, severity, injuryName, bodyPart, cause, happenedDate, expectedReturn, recoveryProgress }: RecoveryPlanProps) {
    return (
        <div className={cn(statusStylesBorder[status] || "border border-l-3 border-l-gray-400", "card-elevated space-y-4")}>
            <div className='flex justify-between'>
                <div className='flex items-start gap-6'>
                    <div className='w-12 h-12 bg-green-500 rounded-full'></div>
                    <div className='flex items-end gap-4'>
                        <h2>{name}</h2>
                        <p><span>{position}</span>.<span>#{squadNumber}</span></p>
                    </div>
                </div>
           <div className='flex-col'>
                 <span className='flex items-center gap-3'>Expected Return </span><p>{expectedReturn}</p>
           </div>
            </div>
                <div className='flex gap-4'> <span>Player Injury .</span> <p>{injuryName}</p> . <p>{bodyPart}</p></div>

            <div className='flex items-center gap-8'>
                <span className={cn(statusStylesDiv[status] || "bg-gray-500/12 text-gray-500", 'py px-3 rounded-2xl')}>Status :{status}</span>
                <span className={cn(severityStyle[severity], "py px-3 rounded-2xl")}>Severity :{severity}</span>
            </div>

            <div className=''>
                <ProgressBar value={recoveryProgress} label='Recovery Progress' />
            </div>
        </div>
    )
}
