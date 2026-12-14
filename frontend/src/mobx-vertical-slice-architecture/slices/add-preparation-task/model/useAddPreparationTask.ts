import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: VerticalSliceDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useMobxAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    { onSuccess },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
