import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import { useMvvmSource } from '../../../source-context';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const source = useMvvmSource();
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
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
