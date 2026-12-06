import { useJotaiResource } from '../../../shared/lib/jotai/useJotaiResource';
import { useMvvmSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useMvvmSource();
  const query = useJotaiResource({
    key: ['jotai-mvvm', source.mode, 'preparation-tasks', carId],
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
