import { useJotaiResource } from '../../../shared/lib/jotai/useJotaiResource';
import type { CarsDataSource } from '../../dataSource';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: CarsDataSource['listTasks'];
  mode: 'http' | 'indexeddb';
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useJotaiResource({
    key: ['jotai-atomic-design', 'preparation-tasks', mode, carId],
    load: () => {
      return listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
