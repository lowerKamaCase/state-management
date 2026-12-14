import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import type { MvvmDataSource } from '../../../data-source';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess?: () => void;
  } & {
    setTaskStatus: MvvmDataSource['setTaskStatus'];
    mode: MvvmDataSource['mode'];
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
        queryKey: ['mvvm-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', mode],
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
