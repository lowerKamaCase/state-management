import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import type { CarsDataSource } from '../../dataSource';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarsDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useMobxAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
