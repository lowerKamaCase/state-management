import { useJotaiAction } from '../../../../../shared/lib/jotai/useJotaiAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useJotaiAction(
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
