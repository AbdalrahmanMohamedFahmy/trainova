import { getPlayer } from '../../mpaAPI/mpa'
import { useQuery } from '@tanstack/react-query'

export default function useGetPlayer(player_name:string) {
  return useQuery({
    queryKey: ['player',player_name],
    queryFn: async () => getPlayer(player_name),
    enabled: !!player_name,
}
  )
}
