import { useXstateResource } from '../../../shared/lib/xstate/useXstateResource';
import { useVerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(carId: string) {
  const { mode, listTasks } = useVerticalSliceDataSource();
  const query = useXstateResource({
    key: ['xstate-vertical-slice', 'preparation-tasks', mode, carId],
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
