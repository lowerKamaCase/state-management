import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.deleteCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars', source.mode],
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
