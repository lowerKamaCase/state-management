import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess?: () => void } & { deleteCar: CarsDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useEffectorAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
