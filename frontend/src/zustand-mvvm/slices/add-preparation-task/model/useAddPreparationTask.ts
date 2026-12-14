import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { MvvmDataSource } from '../../../data-source';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: MvvmDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useZustandAction(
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
