import { useQuery } from '@tanstack/react-query';
import { fetchAnalytics } from '../services/api.ts';

export const useAnalytics = (datasetId: string | null) => {
  return useQuery({
    queryKey: ['analytics', datasetId],
    queryFn: () => fetchAnalytics(datasetId!),
    enabled: !!datasetId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
