import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus(
  args: {
    onSuccess?: () => void;
  } & { setTaskStatus: CarsDataSource['setTaskStatus'] },
) {
  const setTaskStatus = args.setTaskStatus;
  const { onSuccess } = args;

  const mutation = useMobxAction(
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
    {
      onSuccess: () => {
        taskModel.refreshRequested.set(taskModel.refreshRequested.get() + 1);
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
        onSuccess?.();
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
