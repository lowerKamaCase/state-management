import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { PreparationTaskStatus } from '../../../entities/preparation-task';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: TaskDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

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
    {
      onSuccess: () => {
        taskModel.refreshRequested();
        catalogModel.refreshRequested();
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
