import { useXstateResource } from '../../../../shared/lib/xstate/useXstateResource';
import type { TaskDataSource } from './dataSource';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: TaskDataSource['listTasks'];
  mode: TaskDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useXstateResource({
    key: ['xstate-fsd', 'preparation-tasks', mode, carId],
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
