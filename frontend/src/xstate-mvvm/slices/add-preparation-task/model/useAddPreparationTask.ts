import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { MvvmDataSource } from '../../../data-source';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: MvvmDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useXstateAction(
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
