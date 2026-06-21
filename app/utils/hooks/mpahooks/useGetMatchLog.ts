import { getMatchLog } from '../../mpaAPI/mpa'
import { useQuery } from '@tanstack/react-query'

export default function useGetMatchLog(match_id: number) {
  return useQuery({
    queryKey: ['matchLog', match_id],
    queryFn: async () => getMatchLog(match_id),
  })
}
