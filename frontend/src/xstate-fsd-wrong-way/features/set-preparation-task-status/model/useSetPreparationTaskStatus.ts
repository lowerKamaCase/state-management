import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const source = useTaskDataSource();
  const mutation = useXstateAction(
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
        taskModel.actor.send({ type: 'REFRESH' });
        catalogModel.actor.send({ type: 'REFRESH' });
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
