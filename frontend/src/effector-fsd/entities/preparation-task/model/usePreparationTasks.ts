import { useEffectorResource } from '../../../../shared/lib/effector/useEffectorResource';
import { useTaskDataSource } from './dataSource';

export function usePreparationTasks(carId: string) {
  const source = useTaskDataSource();
  const query = useEffectorResource({
    key: ['effector-fsd', 'preparation-tasks', source.mode, carId],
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
