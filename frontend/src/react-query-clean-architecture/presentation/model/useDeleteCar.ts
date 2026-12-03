import { useMutation } from '@tanstack/react-query';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return repository.remove(id);
    },
    onSuccess,
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
