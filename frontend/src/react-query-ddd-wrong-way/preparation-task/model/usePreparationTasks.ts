import { useQuery } from '@tanstack/react-query';
import { useDddSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useDddSource();
  const query = useQuery({
    queryKey: ['ddd-wrong-way', 'preparation-tasks', source.mode, carId],
    queryFn: () => {
      return source.listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error?.message ?? null,
    refetch: query.refetch,
  };
}
