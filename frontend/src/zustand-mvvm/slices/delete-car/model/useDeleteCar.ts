import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { MvvmDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: MvvmDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useZustandAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
