import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { DddDataSource } from '../../../data-source';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess?: () => void;
  } & {
    setTaskStatus: DddDataSource['setTaskStatus'];
    mode: DddDataSource['mode'];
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
        queryKey: ['ddd-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', mode],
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
