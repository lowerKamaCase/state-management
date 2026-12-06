import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
import { useCarsDataSource } from '../../dataSource';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { source } = useCarsDataSource();
  const mutation = useZustandAction(
    ({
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
    { onSuccess },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
