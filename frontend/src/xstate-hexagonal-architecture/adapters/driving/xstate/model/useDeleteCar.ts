import { useXstateAction } from '../../../../../shared/lib/xstate/useXstateAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useXstateAction(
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
