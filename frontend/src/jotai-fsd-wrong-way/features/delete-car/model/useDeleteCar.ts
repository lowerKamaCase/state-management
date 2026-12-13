import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useJotaiAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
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
