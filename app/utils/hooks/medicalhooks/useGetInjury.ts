import { useQuery } from "@tanstack/react-query";
import { getInjury } from "../../medicalAPI/medical";

export default function useGetInjury(id: string) {
  return useQuery({
    queryKey: ["injury", id],
    queryFn: () => getInjury(id),
    enabled: !!id,
  });
}
