import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: MvvmDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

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
      return setTaskStatus(carId, taskId, status);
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
