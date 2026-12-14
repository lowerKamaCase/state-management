import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarsDataSource } from '../../dataSource';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarsDataSource['deleteCar'] },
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
