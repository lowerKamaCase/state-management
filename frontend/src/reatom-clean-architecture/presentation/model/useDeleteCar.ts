import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useReatomAction(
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
