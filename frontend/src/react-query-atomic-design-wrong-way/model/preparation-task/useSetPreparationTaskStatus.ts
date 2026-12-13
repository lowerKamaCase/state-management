import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const { source, mode } = useCarsDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({
      carId,
      taskId,
      status,
    }: {
      carId: string;
      taskId: string;
      status: PreparationTaskStatus;
    }) => {
      return source.setTaskStatus(carId, taskId, status);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
      onSuccess?.();
    },
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
