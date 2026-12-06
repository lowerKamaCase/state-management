import { useXstateResource } from '../../../../shared/lib/xstate/useXstateResource';
import { useTaskDataSource } from './dataSource';

export function usePreparationTasks(carId: string) {
  const source = useTaskDataSource();
  const query = useXstateResource({
    key: ['xstate-fsd', 'preparation-tasks', source.mode, carId],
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
