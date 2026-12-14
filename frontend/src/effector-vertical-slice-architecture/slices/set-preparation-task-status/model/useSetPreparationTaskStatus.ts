import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import type { PreparationTaskStatus } from '../../../common/preparation-task';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess: () => void;
  } & { setTaskStatus: VerticalSliceDataSource['setTaskStatus'] },
) {
  const setTaskStatus = args.setTaskStatus;
  const { onSuccess } = args;

  const mutation = useEffectorAction(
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
