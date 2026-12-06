import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { PreparationTaskStatus } from '../../../common/preparation-task';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { setTaskStatus } = useVerticalSliceDataSource();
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
      return setTaskStatus(carId, taskId, status);
    },
    { onSuccess },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
