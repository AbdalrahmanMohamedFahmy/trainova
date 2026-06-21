import { getSeasonTrends } from '../../mpaAPI/mpa'
import { useQuery } from '@tanstack/react-query';

export default function useGetSeasonTrends() {
  return useQuery({
    queryKey: ['seasonTrends'],
    queryFn: getSeasonTrends,
  });
}
