import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return deleteCar(id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'cars'],
      });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
