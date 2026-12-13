import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export function useSetPreparationTaskStatus({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const { source } = useCarsDataSource();
  const mutation = useJotaiAction(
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
        taskModel.store.set(taskModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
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
