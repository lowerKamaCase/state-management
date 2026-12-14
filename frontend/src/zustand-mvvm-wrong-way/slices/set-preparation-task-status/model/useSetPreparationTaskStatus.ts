import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: MvvmDataSource['setTaskStatus'];
}) {
  const setTaskStatus = args.setTaskStatus;

  const mutation = useZustandAction(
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
        taskModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
        });
        catalogModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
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
