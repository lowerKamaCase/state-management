import { useJotaiResource } from '../../../shared/lib/jotai/useJotaiResource';
import { useVerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(carId: string) {
  const { mode, listTasks } = useVerticalSliceDataSource();
  const query = useJotaiResource({
    key: ['jotai-vertical-slice', 'preparation-tasks', mode, carId],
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
