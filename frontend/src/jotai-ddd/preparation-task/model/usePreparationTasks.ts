import { useJotaiResource } from '../../../shared/lib/jotai/useJotaiResource';
import { useDddSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useDddSource();
  const query = useJotaiResource({
    key: ['jotai-ddd', source.mode, 'preparation-tasks', carId],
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
