import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarRepository } from '../../application/ports/CarRepository';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return removeCar(id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'cars'],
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
