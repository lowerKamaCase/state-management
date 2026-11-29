import { useMutation } from '@tanstack/react-query';
import { setPreparationTaskStatus } from '../../api/tasks';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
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
      return setPreparationTaskStatus(carId, taskId, status);
    },
    onSuccess,
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
