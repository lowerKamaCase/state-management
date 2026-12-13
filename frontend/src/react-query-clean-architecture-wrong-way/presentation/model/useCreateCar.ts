import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CreateCarInput } from '../../domain';

export function useCreateCar({
  createCar,
}: {
  createCar: CarRepository['create'];
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (input: CreateCarInput) => {
      return createCar(input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'cars'],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
