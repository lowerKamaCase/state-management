import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import { catalogModel } from './useCarsList';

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
      onSuccess: async () => {
        catalogModel.refreshRequested.next();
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
