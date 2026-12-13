import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const { source } = useCarsDataSource();
  const mutation = useEffectorAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.refreshRequested();
        catalogModel.refreshRequested();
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
