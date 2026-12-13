import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useSetPreparationTaskStatus() {
  const source = useTaskDataSource();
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
        queryKey: ['fsd-wrong-way', 'preparation-tasks', source.mode],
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
