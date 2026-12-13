import { useMobxAction } from '../../../../../shared/lib/mobx/useMobxAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import { catalogModel } from '../../../../wrong-way-models';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useMobxAction(
    (id: string) => {
      return deleteCar(id);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
        onSuccess();
      },
    },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
