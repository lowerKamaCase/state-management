import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { MvvmDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: MvvmDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useXstateAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
