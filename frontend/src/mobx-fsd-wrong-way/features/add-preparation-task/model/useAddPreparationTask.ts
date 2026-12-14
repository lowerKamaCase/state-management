import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask(
  args: { onSuccess?: () => void } & { addTask: TaskDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useMobxAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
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
