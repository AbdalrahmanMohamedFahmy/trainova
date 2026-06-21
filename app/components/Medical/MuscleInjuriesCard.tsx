import useDeleteInjury from "@/app/utils/hooks/medicalhooks/useDeleteInjury";
import { Pen, Trash } from 'lucide-react';
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MuscleInjuriesCardProps {
  id: string;
  name: string;
  injuryType: string;
  description: string;
  averageRecoveryTimeInDayes: number;
  usedCount?: number;
  /** When present, the card operates on a PlayerInjury record instead of Injury master data */
  playerInjuryId?: string;
}

export default function MuscleInjuriesCard({ id, name, injuryType, description, averageRecoveryTimeInDayes, usedCount, playerInjuryId }: MuscleInjuriesCardProps) {
    const { mutate: deleteInjury } = useDeleteInjury()
    const pathname = usePathname()

    const editHref = playerInjuryId ?? id
      ? `${pathname}/${playerInjuryId ?? id}`
      : `${pathname}/${id}`

    const handleDelete = () => {
      // Only Injury master data can be deleted; PlayerInjury has no DELETE endpoint
      deleteInjury(id)
    }

    return (
        <div className="bg-surfacebg p-4 rounded-lg shadow-md">

            <div className="flex justify-between items-center mb-2">

                <h3 className="text-white">{name}</h3>
                <span className="badge badge-warning">{injuryType}</span>
            </div>

            <div className="flex justify-between items-center">
                <div>
                    <p>{description}</p>
                    <div className="flex gap-10">
                        <p><span className="label">Average Recovery: </span>{averageRecoveryTimeInDayes} days</p>
                        {usedCount !== undefined && <p><span className="label">Used:</span> {usedCount}</p>}
                    </div>
                </div>
                <div className="actions flex gap-4">
                    <Link className="text-info bg-info/12 p-3 rounded-xl hover:cursor-pointer hover:bg-info/28" href={editHref}><Pen /></Link>
                    <button className="text-danger bg-danger/12 p-3 rounded-xl hover:cursor-pointer hover:bg-danger/28" onClick={handleDelete}><Trash /></button>
                </div>
            </div>
        </div>

    )
}