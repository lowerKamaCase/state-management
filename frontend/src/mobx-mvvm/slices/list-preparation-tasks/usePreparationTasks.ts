import { useMobxResource } from '../../../shared/lib/mobx/useMobxResource';
import { useMvvmSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useMvvmSource();
  const query = useMobxResource({
    key: ['mobx-mvvm', source.mode, 'preparation-tasks', carId],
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
