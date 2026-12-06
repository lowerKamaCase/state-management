import { useReatomResource } from '../../../shared/lib/reatom/useReatomResource';
import { useDddSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useDddSource();
  const query = useReatomResource({
    key: ['reatom-ddd', source.mode, 'preparation-tasks', carId],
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
