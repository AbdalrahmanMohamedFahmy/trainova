import { getSquadScores } from '../../mpaAPI/mpa';
import { useQuery } from '@tanstack/react-query';

export default function useGetSquadScores(match_id :number) {
  return useQuery({
    queryKey: ["squad-scores", match_id],
    queryFn: () => getSquadScores(match_id ),
    enabled: !!match_id
  });
}
