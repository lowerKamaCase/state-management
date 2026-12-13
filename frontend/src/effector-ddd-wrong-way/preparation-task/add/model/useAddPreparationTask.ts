import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useDddSource } from '../../../source-context';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const source = useDddSource();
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
