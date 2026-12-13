import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const { source } = useCarsDataSource();
  const mutation = useXstateAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.actor.send({ type: 'REFRESH' });
        catalogModel.actor.send({ type: 'REFRESH' });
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
