import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import { catalogModel } from './useCarsList';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useJotaiAction(
    (id: string) => {
      return removeCar(id);
    },
    {
      onSuccess: async () => {
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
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
