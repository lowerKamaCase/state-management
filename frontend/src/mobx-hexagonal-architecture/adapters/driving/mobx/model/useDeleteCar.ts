import { useMobxAction } from '../../../../../shared/lib/mobx/useMobxAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMobxAction(
    (id: string) => {
      return editing.deleteCar(id);
    },
    { onSuccess },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
