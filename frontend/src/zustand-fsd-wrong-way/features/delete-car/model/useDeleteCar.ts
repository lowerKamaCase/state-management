import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useZustandAction(deleteCar, {
    onSuccess: () => {
      catalogModel.store.setState((state) => {
        return { refreshRequested: state.refreshRequested + 1 };
      });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
