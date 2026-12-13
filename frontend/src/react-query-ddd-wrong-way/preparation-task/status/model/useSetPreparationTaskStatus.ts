import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDddSource } from '../../../source-context';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const source = useDddSource();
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
        queryKey: ['ddd-wrong-way', 'preparation-tasks', source.mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', source.mode],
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
