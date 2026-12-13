import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';

export function useCreateCar({
  createCar,
}: {
  createCar: ForEditingCars['createCar'];
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (input: CreateCarInput) => {
      return createCar(input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'cars'],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
