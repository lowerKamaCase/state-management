import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const { setTaskStatus } = useVerticalSliceDataSource();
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
