import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { PreparationTaskStatus } from '../../../common/preparation-task';
import { useMvvmSource } from '../../../source-context';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useSetPreparationTaskStatus() {
  const source = useMvvmSource();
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
      return source.setTaskStatus(carId, taskId, status);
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
