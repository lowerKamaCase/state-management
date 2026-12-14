import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask(
  args: { onSuccess?: () => void } & { addTask: TaskDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useRxjsAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.refreshRequested.next();
        catalogModel.refreshRequested.next();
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
