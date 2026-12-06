import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMobxAction(
    (id: string) => {
      return repository.remove(id);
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
