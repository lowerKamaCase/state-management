import { useRxjsResource } from '../../../shared/lib/rxjs/useRxjsResource';
import { useVerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(carId: string) {
  const { mode, listTasks } = useVerticalSliceDataSource();
  const query = useRxjsResource({
    key: ['rxjs-vertical-slice', 'preparation-tasks', mode, carId],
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
