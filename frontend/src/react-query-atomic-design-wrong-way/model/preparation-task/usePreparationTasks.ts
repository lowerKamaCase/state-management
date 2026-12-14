import { useQuery } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: CarsDataSource['listTasks'];
  mode: 'http' | 'indexeddb';
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useQuery({
    queryKey: ['atomic-design-wrong-way', 'preparation-tasks', mode, carId],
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
