import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const source = useTaskDataSource();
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
      return source.setTaskStatus(carId, taskId, status);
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
