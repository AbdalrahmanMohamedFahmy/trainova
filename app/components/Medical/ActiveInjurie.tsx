import { cn } from "@/lib/utils"
import { ProgressBar } from '../ProgressBar'
import { type InjurySeverity, type InjuryStatus } from "../../types/medicalTypes"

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

interface ActiveInjurieProps {
  name: string;
  position: string;
  squadNumber: number;
  isNew: boolean;
  status: InjuryStatus;
  severity: InjurySeverity;
  injuryName: string;
  bodyPart: string;
  cause: string;
  happenedDate: Date;
  expectedReturn: Date;
  recoveryProgress: number;
}

export default function ActiveInjurie({ name, position, squadNumber, isNew, status, severity, injuryName, bodyPart, cause, happenedDate, expectedReturn, recoveryProgress }: ActiveInjurieProps) {
    return (
            <div className={cn(statusStylesBorder[status], "card-elevated space-y-4")}>
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-6'>
                        <div className='w-12 h-12 bg-green-500 rounded-full'></div>
                        <div>
                            <h2>{name}</h2>
                            <p><span>{position}</span>.<span>#{squadNumber}</span></p>
                        </div>
                    </div>
                    <span>isNew:{isNew}</span>
                </div>
                <div className='flex items-center gap-8'>
                    <span className={cn(statusStylesDiv[status],'py px-3 rounded-2xl')}>Status :{status}</span>
                    <span className={cn(severityStyle[severity],"py px-3 rounded-2xl")}>Severity :{severity}</span>
                </div>
                <div className='grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4'>
                    <div className="card col-span-3">Injury Name: <p>{injuryName}</p></div>
                    <div className="card col-span-3">Body Part: <p>{bodyPart}</p></div>
                    <div className="card col-span-3">Cause: <p> {cause}</p></div>
                </div>
                <div className='flex items-center gap-3'>
                    <span className='flex items-center gap-3'>Happened: <p>{new Date(happenedDate).toLocaleDateString()}</p></span>
                    <span className='flex items-center gap-3'>Expected Return: <p>{new Date(expectedReturn).toLocaleDateString()}</p></span>
                </div>
                <div className=''>
                    <ProgressBar value={recoveryProgress} label='Recovery Progress' />
                </div>
            </div>
    )
}
