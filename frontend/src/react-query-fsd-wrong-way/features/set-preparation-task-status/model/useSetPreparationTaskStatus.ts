import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: TaskDataSource['setTaskStatus'];
  mode: TaskDataSource['mode'];
}) {
  const setTaskStatus = args.setTaskStatus;
  const mode = args.mode;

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
        queryKey: ['fsd-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars'],
      });
    },
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
