import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { addTask } = useVerticalSliceDataSource();
  const mutation = useRxjsAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.refreshRequested.next();
        catalogModel.refreshRequested.next();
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
