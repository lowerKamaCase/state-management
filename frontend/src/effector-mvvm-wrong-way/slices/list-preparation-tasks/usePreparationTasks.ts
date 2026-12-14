import type { MvvmDataSource } from '../../data-source';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: MvvmDataSource['listTasks'];
  mode: MvvmDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const q = taskModel.useResource({
    key: ['effector-mvvm-wrong-way', 'tasks', mode, carId],
    load: () => {
      return listTasks(carId);
    },
  });
  return {
    tasks: q.data ?? [],
    isLoading: q.isLoading,
    error: q.error,
    refetch: q.refetch,
  };
}
