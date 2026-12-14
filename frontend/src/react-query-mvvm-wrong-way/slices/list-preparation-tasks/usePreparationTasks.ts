import { useQuery } from '@tanstack/react-query';
import type { MvvmDataSource } from '../../data-source';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: MvvmDataSource['listTasks'];
  mode: MvvmDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useQuery({
    queryKey: ['mvvm-wrong-way', 'preparation-tasks', mode, carId],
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
