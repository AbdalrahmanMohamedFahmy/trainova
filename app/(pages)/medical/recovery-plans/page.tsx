"use client"

import RecoveryPlan from "@/app/components/Medical/RecoveryPlan"
import RecoveryPlanPhaseModal from "@/app/components/Medical/RecoveryPlanPhaseModal"
import useGetPlayerInjury from "@/app/utils/hooks/medicalhooks/useGetPlayerInjury"
import { PositionLabel } from "@/app/types/medicalTypes"
import { useMemo, useState } from "react"
import { ClipboardList } from "lucide-react"

const gradeToSeverity: Record<string, string> = {
  "1": "Mild",
  "2": "Medium",
  "3": "Severe",
}

export default function RecoveryPlans() {
  const { data: playerInjuries, isLoading } = useGetPlayerInjury()
  const [modalPii, setModalPii] = useState<string | null>(null)
  const [modalName, setModalName] = useState("")

  // Only show active injuries (not Ended)
  const activeInjuries = useMemo(
    () => (playerInjuries ?? []).filter((pi) => pi.status !== "Ended"),
    [playerInjuries]
  )

  const totalActive = activeInjuries.length
  const expectedThisWeek = activeInjuries.filter((pi) => {
    const due = new Date(pi.expectedReturnDate)
    const now = new Date()
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    return due >= now && due <= weekFromNow
  }).length
  const overdue = activeInjuries.filter((pi) => {
    return new Date(pi.expectedReturnDate) < new Date()
  }).length
  const avgProgress = totalActive > 0
    ? Math.round(
        activeInjuries.reduce((sum, pi) => sum + (pi.recoveryPlanPhasesCount || 0), 0) /
          totalActive *
          20
      )
    : 0

  const ActivePlansSummary = [
    { title: "Plans Active", value: totalActive },
    { title: "Expected Returns This Week", value: expectedThisWeek },
    { title: "Overdue", value: overdue },
    { title: "Avg Recovery Progress", value: `${Math.min(avgProgress, 100)}%` },
  ]

  return (
    <div className="space-y-6">
      <header>
        <h2>Recovery Plans</h2>
        <p>Treatment and rehabilitation programs for injured players — linked to PlayerInjury records</p>
      </header>
      <div className='grid grid-cols-9 lg:grid-cols-12 gap-4'>
        <div className="col-span-9 space-y-4">
          {isLoading && <p className="text-muted-foreground">Loading...</p>}
          {!isLoading && activeInjuries.length === 0 && (
            <p className="text-muted-foreground">No active recovery plans.</p>
          )}
          {activeInjuries.map((pi) => (
            <div key={pi.playerInjuryId} className="space-y-2">
              <RecoveryPlan
                name={pi.userFullName}
                position={PositionLabel[1] ?? "N/A"}
                squadNumber={pi.playerNumber}
                isNew={pi.isNew}
                status={pi.status}
                severity={gradeToSeverity[pi.severtiyGrade] ?? "Medium"}
                injuryName={pi.injuryName}
                bodyPart={pi.bodyPart}
                cause={pi.cause}
                happenedDate={pi.happendAt}
                expectedReturn={pi.expectedReturnDate}
                recoveryProgress={Math.min(pi.recoveryPlanPhasesCount * 20, 100)}
              />
              <button
                type="button"
                onClick={() => {
                  setModalPii(pi.playerInjuryId)
                  setModalName(pi.userFullName)
                }}
                className="btn-secondary flex items-center gap-2 text-sm ml-auto"
              >
                <ClipboardList size={16} />
                Manage Phases
              </button>
            </div>
          ))}
        </div>
        <div className="col-span-3 space-y-4">
          <div className="card-elevated space-y-4">
            <header><h3>Active Plans Summary</h3></header>
            <hr />
            <div className="space-y-2">
              {ActivePlansSummary.map((item, index) => (
                <div className="card-glass flex justify-between" key={index}>
                  <p>{item.title}</p>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className='card-elevated space-y-3'>
            <header className="flex justify-between">
              <h3>Today&apos;s Checkups</h3>
              <p>{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
            </header>
            <hr />
            <div>
              {playerInjuries
                ?.filter((pi) => {
                  const today = new Date().toDateString()
                  return new Date(pi.expectedReturnDate).toDateString() === today
                })
                .slice(0, 5)
                .map((pi) => (
                  <div className='flex items-start gap-4 mb-3' key={pi.playerInjuryId}>
                    <div className="time card-glass">
                      {new Date(pi.expectedReturnDate).getDate()}
                    </div>
                    <div>
                      <span>{pi.userFullName}</span>
                      <p>{pi.injuryName} — {pi.bodyPart}</p>
                    </div>
                  </div>
                ))}
              {(!playerInjuries || playerInjuries.filter((pi) => new Date(pi.expectedReturnDate).toDateString() === new Date().toDateString()).length === 0) && (
                <p className="text-sm text-muted-foreground">No checkups scheduled for today.</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <RecoveryPlanPhaseModal
        playerInjuryId={modalPii ?? ""}
        playerName={modalName}
        open={modalPii !== null}
        onClose={() => setModalPii(null)}
      />
    </div>
  )
}
