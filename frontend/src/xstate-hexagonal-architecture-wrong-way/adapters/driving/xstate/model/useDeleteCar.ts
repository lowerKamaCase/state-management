import { useXstateAction } from '../../../../../shared/lib/xstate/useXstateAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import { catalogModel } from '../../../../wrong-way-models';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useXstateAction(
    (id: string) => {
      return deleteCar(id);
    },
    {
      onSuccess: () => {
        catalogModel.actor.send({ type: 'REFRESH' });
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
