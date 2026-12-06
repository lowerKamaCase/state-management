import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useJotaiAction(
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
