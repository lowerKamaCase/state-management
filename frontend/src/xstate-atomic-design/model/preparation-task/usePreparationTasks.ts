import { useXstateResource } from '../../../shared/lib/xstate/useXstateResource';
import { useCarsDataSource } from '../../dataSource';

export function usePreparationTasks(carId: string) {
  const { source, mode } = useCarsDataSource();
  const query = useXstateResource({
    key: ['xstate-atomic-design', 'preparation-tasks', mode, carId],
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
