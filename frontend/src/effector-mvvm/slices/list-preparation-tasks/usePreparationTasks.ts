import { useEffectorResource } from '../../../shared/lib/effector/useEffectorResource';
import { useMvvmSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useMvvmSource();
  const query = useEffectorResource({
    key: ['effector-mvvm', source.mode, 'preparation-tasks', carId],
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
