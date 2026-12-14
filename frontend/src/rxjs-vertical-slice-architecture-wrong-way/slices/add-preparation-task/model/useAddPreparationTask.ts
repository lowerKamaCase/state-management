import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel, taskModel } from '../../../wrong-way-models';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: VerticalSliceDataSource['addTask'] },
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
