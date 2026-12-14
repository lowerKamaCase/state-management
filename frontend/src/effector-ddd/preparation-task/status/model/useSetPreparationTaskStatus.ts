import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { DddDataSource } from '../../../data-source';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess: () => void;
  } & { setTaskStatus: DddDataSource['setTaskStatus'] },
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
