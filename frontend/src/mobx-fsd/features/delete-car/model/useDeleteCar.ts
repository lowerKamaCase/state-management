import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarDataSource['deleteCar'] },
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
