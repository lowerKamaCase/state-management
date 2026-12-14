import type { CarsDataSource } from '../../dataSource';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: CarsDataSource['listTasks'];
  mode: 'http' | 'indexeddb';
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = taskModel.useResource({
    key: ['effector-atomic-design', 'preparation-tasks', mode, carId],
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
