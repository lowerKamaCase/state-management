import type { VerticalSliceDataSource } from '../../common/data-source';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: VerticalSliceDataSource['listTasks'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = taskModel.useResource({
    key: ['effector-vertical-slice', 'preparation-tasks', mode, carId],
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
