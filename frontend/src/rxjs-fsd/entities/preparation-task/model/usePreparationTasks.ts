import { useRxjsResource } from '../../../../shared/lib/rxjs/useRxjsResource';
import type { TaskDataSource } from './dataSource';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: TaskDataSource['listTasks'];
  mode: TaskDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useRxjsResource({
    key: ['rxjs-fsd', 'preparation-tasks', mode, carId],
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
