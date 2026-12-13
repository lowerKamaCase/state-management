import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { addTask } = useVerticalSliceDataSource();
  const mutation = useXstateAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.actor.send({ type: 'REFRESH' });
        catalogModel.actor.send({ type: 'REFRESH' });
        onSuccess();
      },
    },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
