import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { MvvmDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: MvvmDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useJotaiAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
