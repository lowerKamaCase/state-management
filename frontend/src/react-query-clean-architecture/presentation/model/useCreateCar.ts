import { useMutation } from '@tanstack/react-query';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CreateCarInput } from '../../domain';

export function useCreateCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMutation({
    mutationFn: (input: CreateCarInput) => {
      return repository.create(input);
    },
    onSuccess,
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
