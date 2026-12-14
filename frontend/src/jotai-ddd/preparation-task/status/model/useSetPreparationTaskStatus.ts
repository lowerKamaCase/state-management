import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { DddDataSource } from '../../../data-source';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess: () => void;
  } & { setTaskStatus: DddDataSource['setTaskStatus'] },
) {
  const setTaskStatus = args.setTaskStatus;
  const { onSuccess } = args;

  const mutation = useJotaiAction(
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
