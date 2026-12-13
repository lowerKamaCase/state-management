import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useDddSource } from '../../../source-context';
import { catalogModel, taskModel } from '../../../wrong-way-models';
import type { PreparationTaskStatus } from '../../domain';

export function useSetPreparationTaskStatus() {
  const source = useDddSource();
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
