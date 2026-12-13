import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source, mode } = useCarsDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.deleteCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
