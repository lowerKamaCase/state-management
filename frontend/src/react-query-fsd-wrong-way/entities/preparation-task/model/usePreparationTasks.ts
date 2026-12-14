import { useQuery } from '@tanstack/react-query';
import type { TaskDataSource } from './dataSource';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: TaskDataSource['listTasks'];
  mode: TaskDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useQuery({
    queryKey: ['fsd-wrong-way', 'preparation-tasks', mode, carId],
    queryFn: () => {
      return listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error?.message ?? null,
    refetch: query.refetch,
  };
}
