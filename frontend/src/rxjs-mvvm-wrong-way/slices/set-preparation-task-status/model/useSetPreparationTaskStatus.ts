import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: MvvmDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

  const mutation = useRxjsAction(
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
        taskModel.refreshRequested.next();
        catalogModel.refreshRequested.next();
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
