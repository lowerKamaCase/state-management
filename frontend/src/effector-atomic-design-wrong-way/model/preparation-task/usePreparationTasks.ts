import { useCarsDataSource } from '../../dataSource';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(carId: string) {
  const { source, mode } = useCarsDataSource();
  const query = taskModel.useResource({
    key: ['effector-atomic-design', 'preparation-tasks', mode, carId],
    load: () => {
      return source.listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
