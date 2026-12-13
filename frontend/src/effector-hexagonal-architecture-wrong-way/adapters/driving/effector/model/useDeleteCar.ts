import { useEffectorAction } from '../../../../../shared/lib/effector/useEffectorAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import { catalogModel } from '../../../../wrong-way-models';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useEffectorAction(
    (id: string) => {
      return deleteCar(id);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested();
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
