import { useMobxResource } from '../../../shared/lib/mobx/useMobxResource';
import { useVerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(carId: string) {
  const { mode, listTasks } = useVerticalSliceDataSource();
  const query = useMobxResource({
    key: ['mobx-vertical-slice', 'preparation-tasks', mode, carId],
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
