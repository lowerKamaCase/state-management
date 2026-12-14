import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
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

  const mutation = useReatomAction(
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
        taskModel.refreshRequestedAtom(taskModel.getCtx(), (value) => {
          return value + 1;
        });
        catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
          return value + 1;
        });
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
