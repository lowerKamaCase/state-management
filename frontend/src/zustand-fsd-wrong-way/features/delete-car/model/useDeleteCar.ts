import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useZustandAction(source.deleteCar, {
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
