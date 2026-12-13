import { useZustandAction } from '../../../../../shared/lib/zustand/useZustandAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useZustandAction(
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
