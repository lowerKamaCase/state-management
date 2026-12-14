import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { type CarDataSource } from '../../../entities/car';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useRxjsAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
