import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useXstateAction(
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
