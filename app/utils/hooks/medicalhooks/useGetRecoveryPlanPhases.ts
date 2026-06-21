import { useQuery } from "@tanstack/react-query";
import { getRecoveryPlanPhases } from "../../medicalAPI/medical";

export default function useGetRecoveryPlanPhases(playerInjuryId: string) {
  return useQuery({
    queryKey: ["recovery-plan-phases", playerInjuryId],
    queryFn: () => getRecoveryPlanPhases(playerInjuryId),
    enabled: !!playerInjuryId,
  });
}
