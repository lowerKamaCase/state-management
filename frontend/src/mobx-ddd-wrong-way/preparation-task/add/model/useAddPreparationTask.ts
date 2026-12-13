import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useDddSource } from '../../../source-context';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const source = useDddSource();
  const mutation = useMobxAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.refreshRequested.set(taskModel.refreshRequested.get() + 1);
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
        onSuccess?.();
      },
    },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
