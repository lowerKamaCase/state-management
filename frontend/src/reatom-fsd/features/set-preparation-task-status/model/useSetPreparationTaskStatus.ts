import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useTaskDataSource();
  const mutation = useReatomAction(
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
