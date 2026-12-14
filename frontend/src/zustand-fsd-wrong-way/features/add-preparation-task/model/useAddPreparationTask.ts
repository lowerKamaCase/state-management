import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask(
  args: { onSuccess?: () => void } & { addTask: TaskDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useZustandAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
        });
        catalogModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
        });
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
