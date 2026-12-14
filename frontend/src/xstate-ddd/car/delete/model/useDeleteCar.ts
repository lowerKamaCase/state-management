import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { DddDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: DddDataSource['deleteCar'] },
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
