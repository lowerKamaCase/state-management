import { useVerticalSliceDataSource } from '../../common/data-source';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(carId: string) {
  const { mode, listTasks } = useVerticalSliceDataSource();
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
