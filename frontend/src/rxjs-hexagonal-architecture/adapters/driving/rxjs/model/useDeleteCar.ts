import { useRxjsAction } from '../../../../../shared/lib/rxjs/useRxjsAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useRxjsAction(
    (id: string) => {
      return deleteCar(id);
    },
    { onSuccess },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
