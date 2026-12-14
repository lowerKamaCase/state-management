import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { DddDataSource } from '../../../data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: DddDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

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
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
