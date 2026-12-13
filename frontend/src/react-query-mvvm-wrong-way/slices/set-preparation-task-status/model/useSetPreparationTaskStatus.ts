import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import { useMvvmSource } from '../../../source-context';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const source = useMvvmSource();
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
        queryKey: ['mvvm-wrong-way', 'preparation-tasks', source.mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', source.mode],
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
