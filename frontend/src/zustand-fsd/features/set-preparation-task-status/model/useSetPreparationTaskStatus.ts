import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import {
  type PreparationTaskStatus,
  type TaskDataSource,
} from '../../../entities/preparation-task';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess: () => void;
  } & { setTaskStatus: TaskDataSource['setTaskStatus'] },
) {
  const setTaskStatus = args.setTaskStatus;
  const { onSuccess } = args;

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
