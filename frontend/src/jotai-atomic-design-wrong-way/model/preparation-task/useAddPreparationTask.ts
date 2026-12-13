import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const { source } = useCarsDataSource();
  const mutation = useJotaiAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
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
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
