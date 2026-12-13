import { useQuery } from '@tanstack/react-query';
import { useTaskDataSource } from './dataSource';

export function usePreparationTasks(carId: string) {
  const source = useTaskDataSource();
  const query = useQuery({
    queryKey: ['fsd-wrong-way', 'preparation-tasks', source.mode, carId],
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
