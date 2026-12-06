import { useZustandResource } from '../../../shared/lib/zustand/useZustandResource';
import { useCarsDataSource } from '../../dataSource';

export function usePreparationTasks(carId: string) {
  const { source, mode } = useCarsDataSource();
  const query = useZustandResource({
    key: ['zustand-atomic-design', 'preparation-tasks', mode, carId],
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
