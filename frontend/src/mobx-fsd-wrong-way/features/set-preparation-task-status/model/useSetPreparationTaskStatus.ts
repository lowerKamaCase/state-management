import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const source = useTaskDataSource();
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
      return source.setTaskStatus(carId, taskId, status);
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
