import { useRxjsResource } from '../../../../shared/lib/rxjs/useRxjsResource';
import { useTaskDataSource } from './dataSource';

export function usePreparationTasks(carId: string) {
  const source = useTaskDataSource();
  const query = useRxjsResource({
    key: ['rxjs-fsd', 'preparation-tasks', source.mode, carId],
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
