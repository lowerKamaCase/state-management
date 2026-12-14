import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess?: () => void } & { deleteCar: CarsDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useRxjsAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
