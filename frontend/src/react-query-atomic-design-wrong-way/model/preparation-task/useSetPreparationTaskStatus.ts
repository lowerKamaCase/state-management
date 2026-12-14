import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus(
  args: { onSuccess?: () => void } & {
    setTaskStatus: CarsDataSource['setTaskStatus'];
    mode: 'http' | 'indexeddb';
  },
) {
  const setTaskStatus = args.setTaskStatus;
  const mode = args.mode;
  const { onSuccess } = args;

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
      return setTaskStatus(carId, taskId, status);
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
