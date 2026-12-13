import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import { catalogModel } from './useCarsList';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useEffectorAction(
    (id: string) => {
      return removeCar(id);
    },
    {
      onSuccess: async () => {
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
