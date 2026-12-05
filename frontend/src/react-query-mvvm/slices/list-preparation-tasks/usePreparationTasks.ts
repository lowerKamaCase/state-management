import { useQuery } from '@tanstack/react-query';
import { useMvvmSource } from '../../source-context';

export function usePreparationTasks(carId: string) {
  const source = useMvvmSource();
  const query = useQuery({
    queryKey: ['mvvm', source.mode, 'preparation-tasks', carId],
    queryFn: () => {
      return source.listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error?.message ?? null,
    refetch: query.refetch,
  };
}
