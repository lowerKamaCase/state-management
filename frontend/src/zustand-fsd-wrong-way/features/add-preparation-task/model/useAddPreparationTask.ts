import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const source = useTaskDataSource();
  const mutation = useZustandAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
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
