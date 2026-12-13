import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const { setTaskStatus } = useVerticalSliceDataSource();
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
