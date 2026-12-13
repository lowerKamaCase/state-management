import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useRxjsAction(
    (id: string) => {
      return removeCar(id);
    },
    {
      onSuccess,
    },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
