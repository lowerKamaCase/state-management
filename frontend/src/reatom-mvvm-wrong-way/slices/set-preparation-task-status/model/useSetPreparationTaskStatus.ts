import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: MvvmDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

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
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
